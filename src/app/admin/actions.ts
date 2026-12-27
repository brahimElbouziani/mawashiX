"use server";

import { adminConfig, checkPassword, endSession, startSession } from "@/lib/admin/session";
import { getStore } from "@/lib/analytics/store";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const MAX_ATTEMPTS = 10;
const WINDOW_SECONDS = 15 * 60;

export type LoginState = { error: string } | null;

export async function login(_state: LoginState, form: FormData): Promise<LoginState> {
  const store = getStore();
  if (!adminConfig() || !store) return { error: "L'accès n'est pas encore configuré." };

  // x-real-ip is set by the host, so a visitor can't forge it to get more attempts
  const ip = (await headers()).get("x-real-ip") ?? "local";
  try {
    if ((await store.hit(`login:${ip}`, WINDOW_SECONDS)) > MAX_ATTEMPTS) {
      return { error: "Trop de tentatives. Réessayez dans 15 minutes." };
    }
  } catch (error) {
    console.error("Login limit unavailable:", error);
    return { error: "La base de données ne répond pas. Réessayez dans un instant." };
  }

  if (!checkPassword(String(form.get("password") ?? ""))) {
    return { error: "Mot de passe incorrect." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}
