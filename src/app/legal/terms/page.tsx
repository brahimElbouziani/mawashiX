import { LegalPage } from "@/components/content/legal-page";
import { siteConfig } from "@/config/site";
import { mailHref, telHref } from "@/lib/contact";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Conditions d'utilisation",
  description: "Conditions d'utilisation du site MawashiX.",
  path: "/legal/terms",
  noIndex: true,
});

export default function TermsPage() {
  const { contact, domain } = siteConfig;

  return (
    <LegalPage
      title="Conditions d'utilisation"
      breadcrumb="Conditions"
      updatedAt="27 décembre 2026"
    >
      <p>
        Ces conditions s&apos;appliquent à l&apos;utilisation du site {domain}. La
        fourniture des capteurs et l&apos;accès à la plateforme MawashiX font
        l&apos;objet de conditions distinctes, communiquées avant toute commande.
      </p>

      <h2>Objet du site</h2>
      <p>
        Le site présente MawashiX, publie des articles sur l&apos;élevage connecté et
        permet de demander une démo. Une demande de démo ne vous engage pas à acheter.
      </p>

      <h2>Informations et images</h2>
      <p>
        Les écrans, mesures et alertes montrés sur le site sont des exemples. Ils
        peuvent différer du produit livré.
      </p>

      <h2>Santé animale</h2>
      <p>
        MawashiX aide à repérer des signes inhabituels. Ni le site ni les alertes ne
        remplacent l&apos;examen, le diagnostic ou les conseils d&apos;un vétérinaire.
        En cas de doute sur un animal, contactez votre vétérinaire.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, images et logos du site ne peuvent pas être réutilisés sans
        autorisation préalable, sauf dans les cas prévus par la loi.
      </p>

      <h2>Liens externes</h2>
      <p>
        Le site renvoie vers des services tiers, comme WhatsApp, qui appliquent leurs
        propres conditions.
      </p>

      <h2>Droit applicable</h2>
      <p>Ces conditions sont soumises au droit marocain.</p>

      <h2>Nous contacter</h2>
      <p>
        <a href={mailHref}>{contact.email}</a> ou <a href={telHref}>{contact.phone}</a>.
      </p>
    </LegalPage>
  );
}
