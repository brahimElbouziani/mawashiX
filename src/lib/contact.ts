import { siteConfig } from "@/config/site";

const { contact } = siteConfig;

export const telHref = `tel:${contact.phoneE164}`;
export const mailHref = `mailto:${contact.email}`;

export function whatsappHref(message: string) {
  const number = contact.phoneE164.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(subject: string, body: string) {
  return `${mailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const defaultWhatsappMessage =
  "Bonjour MawashiX, je souhaite en savoir plus sur le suivi de mon troupeau.";
