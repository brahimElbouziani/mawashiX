import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { technologyPoints } from "@/lib/constants";

export function TechnologySection() {
  return (
    <section id="technology" className="bg-muted/60 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          title="La technologie reste simple pour l'utilisateur"
          description="Du capteur au téléphone, l'éleveur reçoit seulement l'information utile, au bon moment."
        />
        <dl className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {technologyPoints.map((point) => (
            <div key={point.title} className="border-t border-foreground/15 py-6">
              <dt className="font-heading text-lg font-semibold">{point.title}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted-foreground">{point.description}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
