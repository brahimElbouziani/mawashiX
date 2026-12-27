import type { AnalyticsEvent, Visit } from "./types";

const TIME_ZONE = "Africa/Casablanca";
const DAY_MS = 86_400_000;

const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE });

export function dayKey(ts: number) {
  return dayFormat.format(ts);
}

export function lastDays(count: number, now: number) {
  return Array.from({ length: count }, (_, i) => dayKey(now - (count - 1 - i) * DAY_MS));
}

/** Joins each page view with its time on page and the contact actions taken from it. */
export function buildVisits(events: AnalyticsEvent[]): Visit[] {
  const visits = new Map<string, Visit>();
  for (const event of events) {
    if (event.type === "view" && !visits.has(event.id)) {
      visits.set(event.id, { ...event, seconds: null, actions: [] });
    }
  }
  for (const event of events) {
    const visit = visits.get(event.id);
    if (!visit) continue;
    if (event.type === "leave") visit.seconds = Math.max(visit.seconds ?? 0, event.seconds);
    if (event.type === "action") visit.actions.push(event.action);
  }
  return [...visits.values()].sort((a, b) => b.ts - a.ts);
}

export function countBy(visits: Visit[], key: (visit: Visit) => string) {
  const counts = new Map<string, number>();
  for (const visit of visits) counts.set(key(visit), (counts.get(key(visit)) ?? 0) + 1);
  return [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
}

export function formatDuration(seconds: number | null) {
  if (seconds === null) return "—";
  if (seconds < 60) return `${seconds} s`;
  return `${Math.floor(seconds / 60)} min ${String(seconds % 60).padStart(2, "0")} s`;
}

export function formatDateTime(ts: number) {
  return new Intl.DateTimeFormat("fr-FR", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(ts);
}

const countryNames = new Intl.DisplayNames(["fr"], { type: "region" });

export function formatPlace(visit: Pick<Visit, "country" | "city">) {
  if (!visit.country) return "Inconnu";
  const country = countryNames.of(visit.country) ?? visit.country;
  return visit.city ? `${visit.city}, ${country}` : country;
}
