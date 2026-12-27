import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { moroccoLivestock } from "@/lib/constants";
import Image from "next/image";

const lineup = [
  { src: "/mawashix_sheep-sm.webp", alt: "Mouton Timahdit", width: 626, height: 580, className: "w-[27%]" },
  { src: "/mawashix_cow.webp", alt: "Vache Holstein", width: 480, height: 820, className: "w-[25%]" },
  { src: "/mawashix_camel-sm.webp", alt: "Dromadaire", width: 596, height: 580, className: "w-[44%]" },
];

export function MoroccoFocusSection() {
  return (
    <section id="animals" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              title="Pensé pour les élevages marocains"
              description="MawashiX est conçu pour le terrain : fermes, pâturages, zones rurales et élevages de différentes tailles."
              className="mb-8 lg:mb-8"
            />
            <dl className="divide-y divide-border border-y border-border">
              {moroccoLivestock.map((item) => (
                <div key={item.title} className="grid grid-cols-[7rem_1fr] gap-4 py-4">
                  <dt className="font-heading font-semibold">{item.title}</dt>
                  <dd className="text-muted-foreground">{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex items-end justify-center gap-[2%] border-b-2 border-brand-green/25">
            {lineup.map(({ className, alt, ...image }) => (
              <Image
                key={image.src}
                {...image}
                alt={alt}
                sizes="(max-width: 1024px) 44vw, 22vw"
                className={`h-auto ${className}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
