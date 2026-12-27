import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/shared/container";

type LegalPageProps = {
  title: string;
  breadcrumb: string;
  updatedAt: string;
  children: React.ReactNode;
};

export function LegalPage({ title, breadcrumb, updatedAt, children }: LegalPageProps) {
  return (
    <SiteShell mainClassName="pt-16 lg:pt-[4.5rem]">
      <Container className="py-14 lg:py-20">
        <Breadcrumbs
          items={[{ label: "Accueil", href: "/" }, { label: breadcrumb }]}
          className="mb-8"
        />
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Dernière mise à jour : {updatedAt}
        </p>
        <div className="prose prose-neutral mt-8 max-w-[68ch] prose-headings:font-heading prose-a:text-brand-green">
          {children}
        </div>
      </Container>
    </SiteShell>
  );
}
