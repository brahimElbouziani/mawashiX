import { LegalPage } from "@/components/content/legal-page";
import { siteConfig } from "@/config/site";
import { mailHref, telHref } from "@/lib/contact";
import { RETENTION_DAYS } from "@/lib/analytics/store";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et protection des données MawashiX.",
  path: "/legal/privacy",
  noIndex: true,
});

export default function PrivacyPage() {
  const { contact, domain } = siteConfig;

  return (
    <LegalPage
      title="Politique de confidentialité"
      breadcrumb="Confidentialité"
      updatedAt="27 décembre 2026"
    >
      <p>
        Cette page explique quelles données personnelles sont traitées lorsque vous
        visitez {domain}{" "}
        ou que vous contactez MawashiX. Elle concerne le site
        vitrine, et non l&apos;application de suivi du troupeau.
      </p>

      <h2>Demande de démo</h2>
      <p>
        Le formulaire vous demande votre nom, votre région, vos animaux et, si vous le
        souhaitez, leur nombre et un message. Ces réponses restent dans votre
        navigateur : le site ne les enregistre pas. Elles servent à préparer un message
        WhatsApp ou un e-mail, que vous choisissez ensuite d&apos;envoyer ou non.
      </p>
      <p>
        Lorsque vous continuez sur WhatsApp, le texte préparé est transmis à ce
        service, qui applique ses propres règles de confidentialité.
      </p>

      <h2>Messages que vous nous envoyez</h2>
      <p>
        Si vous nous écrivez ou nous appelez, nous utilisons vos coordonnées et les
        informations fournies pour vous répondre, organiser une démo et assurer le suivi
        de votre demande.
      </p>

      <h2>Mesure de fréquentation</h2>
      <p>
        Pour mesurer la fréquentation, nous enregistrons les pages ouvertes, leur durée
        de consultation, le site de provenance, le type d&apos;appareil, le lieu
        approximatif et les clics sur nos moyens de contact. Cette mesure ne dépose aucun
        cookie. Votre adresse IP sert à calculer un code de visiteur qui change chaque
        jour, mais nous ne l&apos;enregistrons pas. Ces données sont réservées à MawashiX
        et effacées après {RETENTION_DAYS} jours.
      </p>
      <p>
        Les prestataires qui hébergent et protègent le site peuvent
        traiter des données techniques, comme l&apos;adresse IP, nécessaires à son
        fonctionnement et à sa sécurité.
      </p>

      <h2>Vos droits</h2>
      <p>
        Conformément à la loi marocaine n° 09-08, vous pouvez demander l&apos;accès à
        vos données, leur rectification, ou vous opposer à leur traitement pour des
        motifs légitimes. Vous pouvez aussi vous adresser à la Commission nationale de
        contrôle de la protection des données à caractère personnel (CNDP).
      </p>

      <h2>Nous contacter</h2>
      <p>
        Pour toute question ou demande : <a href={mailHref}>{contact.email}</a> ou{" "}
        <a href={telHref}>{contact.phone}</a>.
      </p>
    </LegalPage>
  );
}
