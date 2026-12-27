"use client";

import { trackAction } from "@/components/shared/visit-tracker";
import { Button } from "@/components/ui/button";
import { mailtoHref, whatsappHref } from "@/lib/contact";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";

const animalOptions = ["Bovins", "Ovins", "Caprins", "Camelins", "Plusieurs espèces"];

const fieldClass =
  "mt-1.5 block h-12 w-full rounded-lg border border-foreground/25 bg-white px-3.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-brand-green focus-visible:ring-3 focus-visible:ring-brand-green/25";

function buildMessage(data: FormData) {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const lines = [
    "Bonjour MawashiX, je souhaite une démo.",
    "",
    `Nom : ${value("name")}`,
    `Région : ${value("region")}`,
    `Animaux : ${value("animals")}`,
  ];
  if (value("herdSize")) lines.push(`Nombre d'animaux : ${value("herdSize")}`);
  if (value("message")) lines.push("", value("message"));
  return lines.join("\n");
}

/** Prepares a WhatsApp message on the visitor's device — nothing is stored by the site. */
export function DemoRequestForm() {
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = buildMessage(new FormData(event.currentTarget));
    setMessage(text);
    trackAction("demo");
    window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-5 text-foreground sm:p-8"
      aria-labelledby="demo-form-title"
    >
      <h3 id="demo-form-title" className="text-xl font-bold">
        Demander une démo
      </h3>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Votre nom
          <input name="name" required maxLength={80} autoComplete="name" className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Région ou commune
          <input
            name="region"
            required
            maxLength={80}
            autoComplete="address-level2"
            className={fieldClass}
          />
        </label>
        <label className="text-sm font-medium">
          Vos animaux
          <select name="animals" className={fieldClass}>
            {animalOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Nombre d&apos;animaux <span className="text-muted-foreground">(facultatif)</span>
          <input
            name="herdSize"
            type="number"
            min={1}
            max={100000}
            inputMode="numeric"
            className={fieldClass}
          />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Votre message <span className="text-muted-foreground">(facultatif)</span>
          <textarea
            name="message"
            rows={3}
            maxLength={600}
            className={`${fieldClass} h-auto resize-y py-3`}
          />
        </label>
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-5 h-12 w-full bg-brand-green text-base text-white hover:bg-brand-green/90"
      >
        <MessageCircle aria-hidden />
        Continuer sur WhatsApp
      </Button>

      <div aria-live="polite">
        {message && (
          <p className="mt-4 rounded-lg bg-brand-green/8 p-4 text-sm leading-relaxed">
            Votre message est prêt : appuyez sur Envoyer dans WhatsApp. Rien ne
            s&apos;ouvre ?{" "}
            <a
              href={whatsappHref(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-green underline underline-offset-4"
            >
              Ouvrir WhatsApp
            </a>{" "}
            ou{" "}
            <a
              href={mailtoHref("Demande de démo MawashiX", message)}
              className="font-semibold text-brand-green underline underline-offset-4"
            >
              envoyer par e-mail
            </a>
            .
          </p>
        )}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        Ce site n&apos;enregistre pas vos réponses : elles servent à préparer votre
        message.{" "}
        <Link href="/legal/privacy" className="underline underline-offset-4 hover:text-foreground">
          Confidentialité
        </Link>
      </p>
    </form>
  );
}
