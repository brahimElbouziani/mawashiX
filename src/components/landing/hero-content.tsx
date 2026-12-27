import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { defaultWhatsappMessage, whatsappHref } from "@/lib/contact";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Link from "next/link";

export function HeroContent() {
  const { hero } = siteConfig;

  return (
    <div className="flex flex-col text-center lg:text-left">
      <h1
        className="font-heading text-[2.125rem] font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl xl:text-[3.5rem]"
      >
        {hero.headline}{" "}
        <span className="text-brand-green">
          {hero.headlineAccent}
        </span>
        .
      </h1>

      <p
        className="mt-4 text-base font-medium leading-snug text-foreground sm:mt-5 sm:text-lg md:text-xl"
      >
        {hero.subheadline}
      </p>

      <p
        className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base lg:mx-0 lg:max-w-lg"
      >
        {hero.description}
      </p>

      <ul
        className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 lg:justify-start"
      >
        {hero.highlights.map((item) => (
          <li
            key={item}
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground"
          >
            <Check className="size-3.5 shrink-0 text-brand-green" aria-hidden />
            {item}
          </li>
        ))}
      </ul>

      <div
        className="mt-8 flex w-full flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
      >
        <Button
          size="lg"
          className="h-11 w-full bg-brand-green text-base text-white hover:bg-brand-green/90 sm:h-12 sm:w-auto sm:px-7"
          render={<Link href="#contact" />}
        >
          Demander une démo
          <ArrowRight data-icon="inline-end" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-11 w-full text-base sm:h-12 sm:w-auto sm:px-7"
          render={
            <a
              href={whatsappHref(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <MessageCircle className="text-brand-green" aria-hidden />
          Écrire sur WhatsApp
        </Button>
      </div>
    </div>
  );
}
