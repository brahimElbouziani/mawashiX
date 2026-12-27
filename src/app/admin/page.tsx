import { logout } from "@/app/admin/actions";
import { LoginForm } from "@/components/admin/login-form";
import { VisitsChart } from "@/components/admin/visits-chart";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { adminConfig, isAdmin } from "@/lib/admin/session";
import {
  buildVisits,
  countBy,
  dayKey,
  formatDateTime,
  formatDuration,
  formatPlace,
  lastDays,
} from "@/lib/analytics/report";
import { getStore, RETENTION_DAYS, type AnalyticsStore } from "@/lib/analytics/store";
import type { ActionName, AnalyticsEvent } from "@/lib/analytics/types";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Visites",
  robots: { index: false, follow: false },
};

const MAX_ROWS = 200;
const ranges = [
  { days: 1, label: "Aujourd'hui" },
  { days: 7, label: "7 jours" },
  { days: 30, label: "30 jours" },
  { days: RETENTION_DAYS, label: `${RETENTION_DAYS} jours` },
];
const actionLabels: Record<ActionName, string> = {
  demo: "Demande de démo",
  whatsapp: "WhatsApp",
  phone: "Appel",
  email: "E-mail",
};

type Filters = { days: number; page?: string; visitor?: string };

async function loadPeriod(store: AnalyticsStore, days: number) {
  const now = Date.now();
  return { dayKeys: lastDays(days, now), events: await store.since(now - days * 86_400_000) };
}

function hrefFor({ days, page, visitor }: Filters) {
  const params = new URLSearchParams({ days: String(days) });
  if (page) params.set("page", page);
  if (visitor) params.set("visitor", visitor);
  return `/admin?${params}`;
}

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-24">
      <h1 className="text-2xl font-bold">{title}</h1>
      {children}
    </main>
  );
}

function Ranking({
  title,
  rows,
  href,
}: {
  title: string;
  rows: { label: string; count: number }[];
  href?: (label: string) => string;
}) {
  return (
    <section>
      <h2 className="font-semibold">{title}</h2>
      <ol className="mt-3 divide-y divide-border border-y border-border text-sm">
        {rows.slice(0, 8).map((row) => (
          <li key={row.label} className="flex items-baseline justify-between gap-4 py-2.5">
            {href ? (
              <Link
                href={href(row.label)}
                className="min-w-0 truncate text-brand-green underline-offset-4 hover:underline"
              >
                {row.label}
              </Link>
            ) : (
              <span className="min-w-0 truncate">{row.label}</span>
            )}
            <span className="tabular-nums">{row.count}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const store = getStore();

  if (!adminConfig() || !store) {
    return (
      <Notice title="Accès non configuré">
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Ajoutez la base de données, ADMIN_PASSWORD (12 caractères minimum) et
          ADMIN_SESSION_SECRET (32 caractères minimum) aux variables d&apos;environnement.
          Les étapes sont dans le README.
        </p>
      </Notice>
    );
  }

  if (!(await isAdmin())) {
    return (
      <Notice title="Administration MawashiX">
        <LoginForm />
      </Notice>
    );
  }

  const params = await searchParams;
  const text = (key: string) => (typeof params[key] === "string" ? params[key] : undefined);
  const days = ranges.find((range) => String(range.days) === text("days"))?.days ?? 7;
  const page = text("page");
  const visitor = text("visitor");

  let period: { dayKeys: string[]; events: AnalyticsEvent[] };
  try {
    period = await loadPeriod(store, days);
  } catch (error) {
    console.error("Visits unavailable:", error);
    return (
      <Notice title="Visites indisponibles">
        <p className="mt-3 text-muted-foreground">
          La base de données ne répond pas. Rechargez la page dans un instant.
        </p>
      </Notice>
    );
  }

  const { dayKeys, events } = period;
  const included = new Set(dayKeys);
  const visits = buildVisits(events).filter(
    (visit) =>
      included.has(dayKey(visit.ts)) &&
      (!page || visit.path === page) &&
      (!visitor || visit.visitor === visitor)
  );

  const timed = visits.filter((visit) => visit.seconds !== null);
  const averageSeconds = timed.length
    ? Math.round(timed.reduce((sum, visit) => sum + (visit.seconds ?? 0), 0) / timed.length)
    : null;
  const perDay = new Map(countBy(visits, (visit) => dayKey(visit.ts)).map((d) => [d.label, d.count]));
  const chartDays = dayKeys.map((day) => ({
    day,
    label: new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: "UTC" }).format(
      new Date(day)
    ),
    count: perDay.get(day) ?? 0,
  }));

  const stats = [
    { label: "Pages vues", value: visits.length.toLocaleString("fr-FR") },
    {
      label: "Visiteurs par jour, cumulés",
      value: new Set(visits.map((visit) => visit.visitor)).size.toLocaleString("fr-FR"),
    },
    { label: "Temps moyen par page", value: formatDuration(averageSeconds) },
    {
      label: "Pages avec prise de contact",
      value: visits.filter((visit) => visit.actions.length).length.toLocaleString("fr-FR"),
    },
  ];

  return (
    <main className="pb-20">
      <Container>
        <header className="flex flex-wrap items-center justify-between gap-4 py-6">
          <h1 className="text-2xl font-bold">Visites du site</h1>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm underline-offset-4 hover:underline">
              Voir le site
            </Link>
            <form action={logout}>
              <Button type="submit" variant="outline" className="h-10 px-4">
                Se déconnecter
              </Button>
            </form>
          </div>
        </header>

        <nav className="flex flex-wrap items-center gap-2" aria-label="Filtres">
          {ranges.map((range) => (
            <Link
              key={range.days}
              href={hrefFor({ days: range.days, page, visitor })}
              aria-current={range.days === days ? "true" : undefined}
              className={cn(
                "flex h-10 items-center rounded-lg px-4 text-sm font-medium",
                range.days === days ? "bg-brand-green text-white" : "bg-muted hover:bg-border"
              )}
            >
              {range.label}
            </Link>
          ))}
          {page && (
            <Link
              href={hrefFor({ days, visitor })}
              className="flex h-10 items-center rounded-lg bg-brand-sand px-4 text-sm"
            >
              Page : {page} — retirer
            </Link>
          )}
          {visitor && (
            <Link
              href={hrefFor({ days, page })}
              className="flex h-10 items-center rounded-lg bg-brand-sand px-4 text-sm"
            >
              Visiteur : {visitor.slice(0, 6)} — retirer
            </Link>
          )}
        </nav>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end border-t-2 border-brand-green pt-3">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-3xl font-semibold">{stat.value}</dd>
            </div>
          ))}
        </dl>

        {visits.length === 0 ? (
          <p className="mt-12 rounded-xl bg-muted p-6 text-muted-foreground">
            Aucune visite sur cette période. Vos propres visites ne sont pas comptées tant que
            vous êtes connecté ici.
          </p>
        ) : (
          <>
            {days > 1 && (
              <section className="mt-12">
                <h2 className="font-semibold">Pages vues par jour</h2>
                <VisitsChart days={chartDays} />
              </section>
            )}

            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <Ranking
                title="Pages les plus vues"
                rows={countBy(visits, (visit) => visit.path)}
                href={(label) => hrefFor({ days, page: label, visitor })}
              />
              <Ranking title="Provenance" rows={countBy(visits, (visit) => visit.source)} />
              <Ranking title="Lieu approximatif" rows={countBy(visits, formatPlace)} />
            </div>

            <section className="mt-12">
              <h2 className="font-semibold">Détail des pages ouvertes</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {visits.length > MAX_ROWS
                  ? `Les ${MAX_ROWS} plus récentes sur ${visits.length}. `
                  : ""}
                Choisissez un visiteur pour suivre son parcours. Son code change chaque jour.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[60rem] text-left text-sm">
                  <thead className="border-b border-foreground/25 text-muted-foreground">
                    <tr>
                      {["Heure", "Page", "Visiteur", "Provenance", "Appareil", "Lieu", "Temps", "Contact"].map(
                        (heading) => (
                          <th key={heading} scope="col" className="py-2.5 pr-4 font-medium">
                            {heading}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {visits.slice(0, MAX_ROWS).map((visit) => (
                      <tr key={visit.id} className="border-b border-border align-top">
                        <td className="py-3 pr-4 whitespace-nowrap tabular-nums">
                          {formatDateTime(visit.ts)}
                        </td>
                        <td className="max-w-64 truncate py-3 pr-4">
                          <Link
                            href={hrefFor({ days, page: visit.path, visitor })}
                            className="text-brand-green underline-offset-4 hover:underline"
                          >
                            {visit.path}
                          </Link>
                        </td>
                        <td className="py-3 pr-4">
                          <Link
                            href={hrefFor({ days, page, visitor: visit.visitor })}
                            className="text-brand-green tabular-nums underline-offset-4 hover:underline"
                          >
                            {visit.visitor.slice(0, 6)}
                          </Link>
                        </td>
                        <td className="max-w-48 truncate py-3 pr-4">{visit.source}</td>
                        <td className="py-3 pr-4">
                          {visit.device}, {visit.browser}, {visit.os}
                        </td>
                        <td className="py-3 pr-4">{formatPlace(visit)}</td>
                        <td className="py-3 pr-4 whitespace-nowrap tabular-nums">
                          {formatDuration(visit.seconds)}
                        </td>
                        <td className="py-3">
                          {[...new Set(visit.actions)].map((name) => actionLabels[name]).join(", ") || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </Container>
    </main>
  );
}
