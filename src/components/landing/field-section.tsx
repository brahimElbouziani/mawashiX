import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { fieldPhotos } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function FieldSection() {
  return (
    <section id="terrain" className="bg-brand-sand py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          title="Déjà sur le terrain"
          description="Nous travaillons dans les étables, auprès des équipes qui s'occupent des animaux chaque jour."
        />
        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr] lg:grid-rows-[auto_auto]">
          {fieldPhotos.map((photo) => (
            <figure key={photo.src} className={cn("flex flex-col", photo.className)}>
              <div className={cn("relative overflow-hidden rounded-xl", photo.frame)}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className={cn("object-cover", photo.position)}
                />
              </div>
              <figcaption className="mt-3 text-sm leading-relaxed text-foreground/80">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
