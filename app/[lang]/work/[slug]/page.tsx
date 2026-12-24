import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, profile, type Locale } from "@/content/profile";
import { systems } from "@/content/systems";
import { workGroups, workItems } from "@/content/work";
import { ui } from "@/content/ui";
import { DiagramPlay } from "@/components/DiagramPlay";
import { FlowDiagram } from "@/components/FlowDiagram";
import { KnowledgeGraph } from "@/components/KnowledgeGraph";
import { PipelineDiagram } from "@/components/PipelineDiagram";

const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const generateStaticParams = () => systems.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const system = systems.find((s) => s.slug === slug);
  if (!isLocale(lang) || !system) return {};
  const title = `${system.name} — ${profile.name[lang]}`;
  const description = system.summary[lang];
  const path = `/work/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: `/${lang}${path}`, languages: { th: `/th${path}`, en: `/en${path}` } },
    openGraph: { title, description, url: `/${lang}${path}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

/** ทุกระบบใช้หัวข้อชุดเดียวกัน ลำดับเดียวกัน หัวข้อที่ไม่มีข้อมูลไม่แสดง */
export default async function WorkDetail({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const system = systems.find((s) => s.slug === slug);
  if (!isLocale(lang) || !system) notFound();

  const index = workItems.findIndex((item) => item.slug === slug);
  const group = workGroups.find((g) => g.items.some((item) => item.slug === slug));
  const project = profile.projects.find((p) => p.slug === workItems[index]?.project);
  const pipeline = profile.projects.find((p) => p.slug === system.pipelineOf)?.diagram;
  const next = workItems[(index + 1) % workItems.length];
  const facts: [string, string | undefined][] = [
    [ui.factRole[lang], (project?.role ?? system.role)?.[lang]],
    [ui.factYear[lang], project?.year],
    [ui.factStack[lang], system.stack.join(", ")],
  ];

  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-5xl px-6 py-14">
      <Link href={`/${lang}/work#${slug}`} className="text-sm text-muted hover:text-accent">
        ← {ui.nav.work[lang]}
        {group && ` / ${group.title[lang]}`}
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{system.name}</h1>
      <p className="mt-4 max-w-[68ch] text-lg text-muted">{system.summary[lang]}</p>
      {system.link && (
        <a href={system.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-accent hover:underline">
          {new URL(system.link).hostname.replace(/^www\./, "")} ↗
        </a>
      )}

      <dl className="mt-8 divide-y divide-border/60 border-y border-border">
        {facts.map(
          ([label, value]) =>
            value && (
              <div key={label} className="grid gap-x-6 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="text-muted">{label}</dt>
                <dd className="max-w-[68ch]">{value}</dd>
              </div>
            ),
        )}
      </dl>

      {system.uses && (
        <Block title={ui.workUses[lang]}>
          <dl className="divide-y divide-border/60 border-y border-border">
            {system.uses.map((use) => (
              <div key={use.name.en} className="grid gap-x-6 py-3 sm:grid-cols-[11rem_1fr]">
                <dt className="font-medium">{use.name[lang]}</dt>
                <dd className="max-w-[68ch] text-muted">{use.text[lang]}</dd>
              </div>
            ))}
          </dl>
        </Block>
      )}

      {(system.diagram || pipeline) && (
        <Block title={ui.workHow[lang]}>
          <DiagramPlay label={ui.replay[lang]}>
            {system.diagram && <FlowDiagram flow={system.diagram} lang={lang} title={`${system.name} diagram`} />}
            {pipeline && (
              <PipelineDiagram t={pipeline} lang={lang} caption={ui.workHow[lang]} scrollHint={ui.scrollHint[lang]} className="" />
            )}
          </DiagramPlay>
        </Block>
      )}

      {system.notes && (
        <Block title={ui.workNotes[lang]}>
          <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-muted">
            {system.notes.map((note) => (
              <li key={note.en}>{note[lang]}</li>
            ))}
          </ul>
        </Block>
      )}

      {project && (
        <Block title={ui.workResult[lang]}>
          <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-muted">
            {project.impact.map((item) => (
              <li key={item.en}>{item[lang]}</li>
            ))}
          </ul>
        </Block>
      )}

      {system.shots && (
        <Block title={ui.workShots[lang]}>
          <div className={`grid items-start gap-x-6 gap-y-8 ${system.shots.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {system.shots.map((shot) => (
              // max-w กันภาพเล็กถูกขยายจนแตก
              <figure key={shot.file} className={`min-w-0 ${shot.wide ? "sm:col-span-2" : ""}`} style={{ maxWidth: shot.width }}>
                <a
                  href={`/work/${shot.file}`}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${ui.openImage[lang]}: ${shot.caption[lang]}`}
                  className="block overflow-hidden rounded-lg border border-border transition-colors hover:border-accent/50"
                >
                  <Image
                    src={`/work/${shot.file}`}
                    width={shot.width}
                    height={shot.height}
                    sizes={(system.shots?.length ?? 0) > 1 && !shot.wide ? "(min-width: 1024px) 476px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 976px, 100vw"}
                    alt={`${system.name}: ${shot.caption[lang]}`}
                    className="h-auto w-full"
                  />
                </a>
                <figcaption className="mt-2 text-sm text-muted">{shot.caption[lang]}</figcaption>
              </figure>
            ))}
          </div>
        </Block>
      )}

      {system.vaultGraph && (
        <Block title={ui.workGraph[lang]}>
          <KnowledgeGraph caption={ui.graphCaption[lang]} label={ui.graphLabel[lang]} />
        </Block>
      )}

      <Link href={`/${lang}/work/${next.slug}`} className="group mt-16 flex justify-between gap-6 border-t border-border pt-6">
        <span className="text-muted">{ui.workNext[lang]}</span>
        <span className="font-medium group-hover:text-accent">{systems.find((s) => s.slug === next.slug)?.name} →</span>
      </Link>
    </main>
  );
}
