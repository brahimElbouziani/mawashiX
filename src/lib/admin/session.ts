import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "mawashix_admin";
const MAX_AGE = 60 * 60 * 12;
const MIN_PASSWORD = 12;
const MIN_SECRET = 32;

/** Null unless both values are strong enough — the panel stays closed rather than weakly open. */
export function adminConfig() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  if (password.length < MIN_PASSWORD || secret.length < MIN_SECRET) return null;
  return { password, secret };
}

function safeEqual(a: string, b: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
}

/** The password is part of the signature, so changing it signs everyone out. */
function sign(expires: number, config: { password: string; secret: string }) {
  return createHmac("sha256", config.secret)
    .update(`admin|${expires}|${config.password}`)
    .digest("hex");
}

export function checkPassword(input: string) {
  const config = adminConfig();
  return config !== null && safeEqual(input, config.password);
}

export async function isAdmin() {
  const config = adminConfig();
  const token = (await cookies()).get(COOKIE)?.value;
  if (!config || !token) return false;
  const [expiresText, signature = ""] = token.split(".");
  const expires = Number(expiresText);
  if (!Number.isFinite(expires) || expires < Date.now()) return false;
  return safeEqual(signature, sign(expires, config));
}

export async function startSession() {
  const config = adminConfig();
  if (!config) throw new Error("Admin access is not configured");
  const expires = Date.now() + MAX_AGE * 1000;
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, config)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}
