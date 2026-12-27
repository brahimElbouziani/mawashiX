"use client";

import type { HealthChip, HealthStatus } from "@/lib/constants";
import { VitalWaveLine } from "@/components/landing/vital-wave-line";
import { cn } from "@/lib/utils";
import {
  Activity,
  Clock,
  HeartPulse,
  Thermometer,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const chipIcons: Record<string, LucideIcon> = {
  status: HeartPulse,
  temperature: Thermometer,
  activity: Activity,
  sync: Clock,
};

function valueColor(status: HealthStatus) {
  if (status === "normal") return "text-brand-green";
  if (status === "warning") return "text-amber-700";
  if (status === "critical") return "text-red-600";
  return "text-brand-blue";
}

function resolvePanelStatus(chips: HealthChip[]): HealthStatus {
  const statusChip = chips.find((c) => c.id === "status");
  if (statusChip) return statusChip.status;
  if (chips.some((c) => c.status === "critical")) return "critical";
  if (chips.some((c) => c.status === "warning")) return "warning";
  return "normal";
}

export function HealthSurveillanceChips({ chips }: { chips: HealthChip[] }) {
  return (
    <dl className="grid grid-cols-2 gap-2">
      {chips.map((chip) => {
        const Icon = chipIcons[chip.id] ?? HeartPulse;
        return (
          <div key={chip.id} className="rounded-xl bg-white p-3">
            <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Icon className="size-3.5 shrink-0" aria-hidden />
              {chip.label}
            </dt>
            <dd>
              <span
                className={cn(
                  "mt-1 block text-sm font-semibold leading-snug sm:text-base",
                  valueColor(chip.status)
                )}
              >
                {chip.value}
              </span>
              <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                {chip.detail}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Ligne vitale seule */
export function HealthSurveillancePanel({
  chips,
  animalId,
}: {
  chips: HealthChip[];
  animalId?: string;
}) {
  const panelStatus = resolvePanelStatus(chips);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={animalId ?? panelStatus}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      >
        <VitalWaveLine status={panelStatus} />
      </motion.div>
    </AnimatePresence>
  );
}
