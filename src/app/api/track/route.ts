import { adminConfig, isAdmin } from "@/lib/admin/session";
import { dayKey } from "@/lib/analytics/report";
import { getStore } from "@/lib/analytics/store";
import { actionNames, type ActionName, type AnalyticsEvent } from "@/lib/analytics/types";
import {
  isBot,
  parseUserAgent,
  readLocation,
  readSource,
  visitorId,
} from "@/lib/analytics/visitor";

const MAX_BODY = 2000;
const MAX_PER_MINUTE = 60;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const done = () => new Response(null, { status: 204 });
const rejected = () => new Response(null, { status: 400 });

export async function POST(request: Request) {
  const { headers } = request;
  if (headers.get("sec-fetch-site") !== "same-origin") return rejected();

  const text = await request.text();
  if (text.length > MAX_BODY) return rejected();

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(text);
  } catch {
    return rejected();
  }
  if (typeof body !== "object" || body === null) return rejected();

  const { id, type } = body;
  if (typeof id !== "string" || !UUID.test(id)) return rejected();

  const store = getStore();
  const config = adminConfig();
  const userAgent = headers.get("user-agent") ?? "";
  // The admin's own visits would distort the figures
  if (!store || !config || isBot(userAgent) || (await isAdmin())) return done();

  const ts = Date.now();
  const visitor = visitorId(headers, dayKey(ts), config.secret);

  let event: AnalyticsEvent;
  if (type === "view") {
    const { path, referrer } = body;
    if (typeof path !== "string" || !path.startsWith("/") || path.length > 200) return rejected();
    event = {
      type,
      id,
      ts,
      visitor,
      path,
      source: readSource(referrer, headers.get("host")),
      ...parseUserAgent(userAgent),
      ...readLocation(headers),
    };
  } else if (type === "leave") {
    const seconds = Math.round(Number(body.seconds));
    if (!Number.isFinite(seconds) || seconds < 0) return rejected();
    event = { type, id, ts, seconds: Math.min(seconds, 3600) };
  } else if (type === "action") {
    if (!actionNames.includes(body.action as ActionName)) return rejected();
    event = { type, id, ts, action: body.action as ActionName };
  } else {
    return rejected();
  }

  try {
    if ((await store.hit(`track:${visitor}`, 60)) <= MAX_PER_MINUTE) await store.append(event);
  } catch (error) {
    console.error("Visit not recorded:", error);
  }
  return done();
}
