"use client";

import { useState } from "react";

type Day = { day: string; label: string; count: number };

const plural = (count: number) => `${count} page${count > 1 ? "s" : ""} vue${count > 1 ? "s" : ""}`;

export function VisitsChart({ days }: { days: Day[] }) {
  const [active, setActive] = useState<number | null>(null);
  const peak = Math.max(...days.map((day) => day.count));
  const max = Math.max(peak, 1);
  const shown = active === null ? null : days[active];

  return (
    <div>
      <p className="h-6 text-sm text-muted-foreground" aria-live="polite">
        {shown ? (
          <>
            <strong className="text-foreground">{plural(shown.count)}</strong> le {shown.label}
          </>
        ) : (
          `Maximum : ${plural(peak)} en une journée`
        )}
      </p>
      <div
        className="mt-2 flex h-44 border-b border-foreground/25"
        onPointerLeave={() => setActive(null)}
      >
        {days.map((day, i) => (
          <button
            key={day.day}
            type="button"
            aria-label={`${day.label} : ${plural(day.count)}`}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            className="flex h-full min-w-0 flex-1 items-end justify-center px-px outline-none focus-visible:bg-brand-green/10"
          >
            <span
              className="block w-full max-w-6 rounded-t-[4px] bg-brand-green transition-opacity"
              style={{
                height: day.count ? `max(3px, ${(day.count / max) * 100}%)` : 0,
                opacity: active === null || active === i ? 1 : 0.55,
              }}
            />
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
        <span>{days[0].label}</span>
        <span>{days[days.length - 1].label}</span>
      </div>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-muted-foreground">Voir en tableau</summary>
        <table className="mt-2 w-full max-w-xs tabular-nums">
          <tbody>
            {days.map((day) => (
              <tr key={day.day} className="border-b border-border">
                <th scope="row" className="py-1.5 text-left font-normal">{day.label}</th>
                <td className="py-1.5 text-right">{day.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
