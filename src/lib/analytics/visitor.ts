import "server-only";

import { createHmac } from "node:crypto";
import { siteConfig } from "@/config/site";
import type { ViewEvent } from "./types";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse|curl|wget|python|axios|monitor/i;

export function isBot(userAgent: string) {
  return !userAgent || BOT.test(userAgent);
}

/** The key changes every day, so visits can't be linked from one day to the next. */
export function visitorId(headers: Headers, day: string, secret: string) {
  const ip =
    headers.get("cf-connecting-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local";
  return createHmac("sha256", secret)
    .update(`${day}|${ip}|${headers.get("user-agent") ?? ""}`)
    .digest("hex")
    .slice(0, 10);
}

export function parseUserAgent(ua: string): Pick<ViewEvent, "device" | "browser" | "os"> {
  const tablet = /iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua));
  const mobile = /Mobi|iPhone|Android/i.test(ua);
  const browser = /Edg/i.test(ua)
    ? "Edge"
    : /OPR|Opera/i.test(ua)
      ? "Opera"
      : /SamsungBrowser/i.test(ua)
        ? "Samsung Internet"
        : /FBAN|FBAV/i.test(ua)
          ? "Facebook"
          : /Instagram/i.test(ua)
            ? "Instagram"
            : /Firefox|FxiOS/i.test(ua)
              ? "Firefox"
              : /Chrome|CriOS/i.test(ua)
                ? "Chrome"
                : /Safari/i.test(ua)
                  ? "Safari"
                  : "Autre";
  const os = /iPhone|iPad/i.test(ua)
    ? "iOS"
    : /Android/i.test(ua)
      ? "Android"
      : /Windows/i.test(ua)
        ? "Windows"
        : /Mac OS X/i.test(ua)
          ? "macOS"
          : /Linux/i.test(ua)
            ? "Linux"
            : "Autre";
  return { device: tablet ? "Tablette" : mobile ? "Mobile" : "Ordinateur", browser, os };
}

/** Behind Cloudflare, Vercel's own geo headers describe Cloudflare's server, not the visitor. */
export function readLocation(headers: Headers) {
  const viaCloudflare = headers.has("cf-ray");
  const country = headers.get(viaCloudflare ? "cf-ipcountry" : "x-vercel-ip-country") ?? "";
  let city = headers.get(viaCloudflare ? "cf-ipcity" : "x-vercel-ip-city") ?? "";
  try {
    city = viaCloudflare
      ? Buffer.from(city, "latin1").toString("utf8")
      : decodeURIComponent(city);
  } catch {
    city = "";
  }
  return {
    country: /^[A-Z]{2}$/.test(country) && country !== "XX" ? country : "",
    city: city.slice(0, 80),
  };
}

export function readSource(referrer: unknown, host: string | null) {
  if (typeof referrer !== "string" || !referrer) return "Accès direct";
  try {
    const name = new URL(referrer).hostname.replace(/^www\./, "");
    const own = [host?.split(":")[0]?.replace(/^www\./, ""), siteConfig.domain];
    return own.includes(name) ? "Navigation interne" : name.slice(0, 100);
  } catch {
    return "Accès direct";
  }
}
