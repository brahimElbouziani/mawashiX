import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { audienceCards } from "@/lib/constants";
import { Check } from "lucide-react";

export function FarmersVetsSection() {
  return (
    <section id="audience" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          title="Pour les éleveurs, vétérinaires et coopératives"
          description="MawashiX accompagne ceux qui prennent soin des animaux, sur le terrain et à distance."
        />
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          {audienceCards.map((card) => (
            <div key={card.title} className="border-t-2 border-brand-green pt-5">
              <h3 className="text-xl font-bold">{card.title}</h3>
              <ul className="mt-4 space-y-3">
                {card.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 leading-relaxed text-foreground/80">
                    <Check className="mt-1 size-4 shrink-0 text-brand-green" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
