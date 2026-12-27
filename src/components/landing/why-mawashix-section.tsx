import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { whyBenefits, whySigns } from "@/lib/constants";
import { Check } from "lucide-react";

export function WhyMawashiXSection() {
  return (
    <section id="why" className="bg-brand-forest py-16 text-white sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          inverted
          title="Les problèmes de santé sont souvent détectés trop tard"
          description="MawashiX aide à repérer les signes faibles plus tôt, quand il est encore temps d'agir."
        />
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-lg font-semibold text-brand-tag">Signes surveillés</h3>
            <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
              {whySigns.map((sign) => (
                <li key={sign} className="py-3.5 font-heading text-xl font-semibold sm:text-2xl">
                  {sign}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-brand-tag">Ce que vous y gagnez</h3>
            <ul className="mt-4 space-y-4">
              {whyBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-base sm:text-lg">
                  <Check className="mt-1 size-5 shrink-0 text-brand-tag" aria-hidden />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
