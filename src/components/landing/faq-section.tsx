import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { homeFaqs } from "@/config/seo";
import { Plus } from "lucide-react";

export function FaqSection() {
  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-x-16 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeader title="Questions fréquentes" />
          <div className="divide-y divide-border border-y border-border">
            {homeFaqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-heading text-lg font-semibold outline-none focus-visible:ring-3 focus-visible:ring-brand-green/40 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus
                    className="size-5 shrink-0 text-brand-green transition-transform group-open:rotate-45"
                    aria-hidden
                  />
                </summary>
                <p className="max-w-[65ch] pb-6 leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
