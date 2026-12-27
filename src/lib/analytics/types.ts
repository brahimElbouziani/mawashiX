export const actionNames = ["demo", "whatsapp", "phone", "email"] as const;
export type ActionName = (typeof actionNames)[number];

export type ViewEvent = {
  type: "view";
  id: string;
  ts: number;
  /** Rotates daily; cannot be turned back into an IP address */
  visitor: string;
  path: string;
  source: string;
  device: "Mobile" | "Tablette" | "Ordinateur";
  browser: string;
  os: string;
  country: string;
  city: string;
};

/** Time the page was actually visible, cumulative — the largest value wins */
export type LeaveEvent = { type: "leave"; id: string; ts: number; seconds: number };
export type ActionEvent = { type: "action"; id: string; ts: number; action: ActionName };

export type AnalyticsEvent = ViewEvent | LeaveEvent | ActionEvent;

export type Visit = ViewEvent & { seconds: number | null; actions: ActionName[] };
