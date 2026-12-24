import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, profile, type Locale } from "@/content/profile";
import { workGroups } from "@/content/work";
import { ui } from "@/content/ui";
import { WorkRow } from "@/components/WorkRow";

const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export async function generateMetadata({ params }: PageProps<"/[lang]/work">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const title = `${ui.nav.work[lang]} — ${profile.name[lang]}`;
  const description = ui.workLead[lang];
  return {
    title,
    description,
    alternates: { canonical: `/${lang}/work`, languages: { th: "/th/work", en: "/en/work" } },
    openGraph: { title, description, url: `/${lang}/work` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Work({ params }: PageProps<"/[lang]/work">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-5xl px-6 py-14">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{ui.nav.work[lang]}</h1>
      <p className="mt-3 max-w-[60ch] text-muted">{ui.workLead[lang]}</p>
      {workGroups.map((group) => (
        <section key={group.id} aria-labelledby={`group-${group.id}`} className="mt-12">
          <h2 id={`group-${group.id}`} className="border-b border-border pb-2 text-lg font-semibold">
            {group.title[lang]}
          </h2>
          <ul className="divide-y divide-border/60">
            {group.items.map((item) => (
              <WorkRow key={item.slug} item={item} lang={lang} />
            ))}
          </ul>
        </section>
      ))}
      <p className="mt-12 max-w-[68ch] text-sm text-muted">{ui.workAlso[lang]}</p>
    </main>
  );
}
