"use client";

import type { ActionName } from "@/lib/analytics/types";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

let currentView: string | null = null;
let previousUrl: string | null = null;

function send(payload: Record<string, unknown>) {
  navigator.sendBeacon("/api/track", JSON.stringify(payload));
}

export function trackAction(action: ActionName) {
  if (currentView) send({ type: "action", id: currentView, action });
}

function actionFromLink(href: string): ActionName | null {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  return null;
}

/** Records page opens, visible time and contact clicks. Sets no cookie. */
export function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;

    const id = crypto.randomUUID();
    currentView = id;
    send({ type: "view", id, path: pathname, referrer: previousUrl ?? document.referrer });
    previousUrl = window.location.origin + pathname;

    let visibleMs = 0;
    let visibleSince = document.visibilityState === "visible" ? performance.now() : null;

    const report = () => {
      if (visibleSince === null) return;
      visibleMs += performance.now() - visibleSince;
      visibleSince = null;
      send({ type: "leave", id, seconds: Math.round(visibleMs / 1000) });
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") report();
      else visibleSince ??= performance.now();
    };
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const action = link && actionFromLink(link.getAttribute("href") ?? "");
      if (action) trackAction(action);
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", report);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", report);
      document.removeEventListener("click", onClick);
      report();
      if (currentView === id) currentView = null;
    };
  }, [pathname]);

  return null;
}
