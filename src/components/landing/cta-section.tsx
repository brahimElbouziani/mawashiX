import { DemoRequestForm } from "@/components/landing/demo-request-form";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";
import { defaultWhatsappMessage, mailHref, telHref, whatsappHref } from "@/lib/contact";
import { Mail, MessageCircle, Phone } from "lucide-react";

const { contact } = siteConfig;

const channels = [
  { icon: Phone, label: "Téléphone", value: contact.phone, href: telHref },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: contact.phone,
    href: whatsappHref(defaultWhatsappMessage),
  },
  { icon: Mail, label: "E-mail", value: contact.email, href: mailHref },
];

export function CTASection() {
  return (
    <section id="contact" className="bg-brand-forest py-16 text-white sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Commencez à connecter votre troupeau
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
              Testez MawashiX sur un petit groupe d&apos;animaux et découvrez comment les
              données peuvent aider votre élevage.
            </p>

            <ul className="mt-8 max-w-md divide-y divide-white/15 border-y border-white/15">
              {channels.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("https")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center gap-4 py-4 outline-none focus-visible:ring-3 focus-visible:ring-brand-tag"
                  >
                    <Icon className="size-5 shrink-0 text-brand-tag" aria-hidden />
                    <span>
                      <span className="block text-sm text-white/70">{label}</span>
                      <span className="block text-lg font-semibold underline-offset-4 group-hover:underline">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <DemoRequestForm />
        </div>
      </Container>
    </section>
  );
}
