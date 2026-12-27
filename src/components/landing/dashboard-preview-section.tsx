"use client";

import { DashboardAnimalPreview } from "@/components/landing/dashboard-animal-preview";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { dashboardInfoItems } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function DashboardPreviewSection() {
  return (
    <section id="dashboard" className="relative overflow-x-clip bg-muted/60 py-16 sm:py-20 lg:py-24">
      <Container className="relative">
        <ScrollReveal>
          <div>
            <SectionHeader
              title="Tout votre troupeau en un seul écran"
              description="MawashiX transforme les données du capteur en informations simples pour l'éleveur."
              className="mb-0 lg:mb-0"
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {(["Normal", "À surveiller", "Alerte"] as const).map((status) => (
                <span
                  key={status}
                  className={cn(
                    "rounded-full border px-3 py-1 text-sm font-semibold",
                    status === "Normal" && "border-brand-green/25 bg-brand-green/10 text-brand-green",
                    status === "À surveiller" && "border-amber-500/25 bg-amber-500/10 text-amber-700",
                    status === "Alerte" && "border-red-500/25 bg-red-500/10 text-red-600"
                  )}
                >
                  {status}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="relative mt-8 sm:mt-10">
            <DashboardAnimalPreview />
          </div>
        </ScrollReveal>

        <p className="mt-8 max-w-3xl leading-relaxed text-muted-foreground">
          Pour chaque animal : {dashboardInfoItems.join(", ").toLowerCase()}.
        </p>
      </Container>
    </section>
  );
}
