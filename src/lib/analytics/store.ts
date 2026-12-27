import "server-only";

import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { AnalyticsEvent } from "./types";

export const RETENTION_DAYS = 90;
const RETENTION_MS = RETENTION_DAYS * 86_400_000;
const MAX_EVENTS = 50_000;
const KEY = "mawashix:visits";

export interface AnalyticsStore {
  append(event: AnalyticsEvent): Promise<void>;
  since(ts: number): Promise<AnalyticsEvent[]>;
  /** Counts hits on a key that resets after `ttlSeconds` */
  hit(key: string, ttlSeconds: number): Promise<number>;
}

function redisStore(url: string, token: string): AnalyticsStore {
  async function pipeline(commands: (string | number)[][]) {
    const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Redis responded ${response.status}`);
    const results = (await response.json()) as { result?: unknown; error?: string }[];
    const failed = results.find((item) => item.error);
    if (failed) throw new Error(`Redis: ${failed.error}`);
    return results.map((item) => item.result);
  }

  return {
    async append(event) {
      await pipeline([
        ["ZADD", KEY, event.ts, JSON.stringify(event)],
        ["ZREMRANGEBYSCORE", KEY, "-inf", event.ts - RETENTION_MS],
        ["ZREMRANGEBYRANK", KEY, 0, -(MAX_EVENTS + 1)],
      ]);
    },
    async since(ts) {
      const [rows] = await pipeline([["ZRANGEBYSCORE", KEY, ts, "+inf"]]);
      return (rows as string[]).map((row) => JSON.parse(row) as AnalyticsEvent);
    },
    async hit(key, ttlSeconds) {
      const name = `mawashix:hit:${key}`;
      const [, count] = await pipeline([
        ["SET", name, 0, "EX", ttlSeconds, "NX"],
        ["INCR", name],
      ]);
      return Number(count);
    },
  };
}

const localHits = new Map<string, { count: number; resetAt: number }>();

/** One JSON event per line. For a single long-running server, not for Vercel. */
function fileStore(file: string): AnalyticsStore {
  return {
    async append(event) {
      await mkdir(path.dirname(file), { recursive: true });
      await appendFile(file, `${JSON.stringify(event)}\n`);
    },
    async since(ts) {
      const text = await readFile(file, "utf8").catch((error: NodeJS.ErrnoException) => {
        if (error.code === "ENOENT") return "";
        throw error;
      });
      return text
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as AnalyticsEvent)
        .filter((event) => event.ts >= ts);
    },
    async hit(key, ttlSeconds) {
      const now = Date.now();
      const entry = localHits.get(key);
      if (!entry || entry.resetAt < now) {
        localHits.set(key, { count: 1, resetAt: now + ttlSeconds * 1000 });
        return 1;
      }
      entry.count += 1;
      return entry.count;
    },
  };
}

/** Returns null when no storage is configured, so the public site keeps working. */
export function getStore(): AnalyticsStore | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) return redisStore(url, token);
  if (process.env.ANALYTICS_FILE) return fileStore(process.env.ANALYTICS_FILE);
  return null;
}
