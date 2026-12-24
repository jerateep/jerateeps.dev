import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { locales, profile, type Locale } from "@/content/profile";
import { systems } from "@/content/systems";
import { ui } from "@/content/ui";
import { FlowDiagram } from "@/components/FlowDiagram";
import { KnowledgeGraph } from "@/components/KnowledgeGraph";
import { PipelineDiagram } from "@/components/PipelineDiagram";
import { Tag } from "@/components/Tag";

const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export async function generateMetadata({ params }: PageProps<"/[lang]/work">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const title = `${ui.galleryTitle[lang]} — ${profile.name[lang]}`;
  const description = ui.galleryLead[lang];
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
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{ui.galleryTitle[lang]}</h1>
      <p className="mt-4 max-w-[68ch] text-muted">{ui.galleryLead[lang]}</p>
      <nav aria-label={ui.galleryJump[lang]} className="mt-6">
        <ul className="flex flex-wrap gap-2">
          {systems.map((system) => (
            <li key={system.slug}>
              <a
                href={`#${system.slug}`}
                className="inline-block rounded-full border border-border px-3 py-1 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {system.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {systems.map((system) => {
        const pipeline = profile.projects.find((p) => p.slug === system.pipelineOf)?.diagram;
        return (
          <section key={system.slug} id={system.slug} className="mt-14 scroll-mt-20 border-t border-border/70 pt-10">
            <h2 className="text-xl font-semibold">{system.name}</h2>
            <p className="mt-2 max-w-[68ch] text-muted">{system.summary[lang]}</p>
            {system.link && (
              <a
                href={system.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-accent hover:underline"
              >
                {new URL(system.link).hostname.replace(/^www\./, "")} ↗
              </a>
            )}
            <ul aria-label={ui.galleryStack[lang]} className="mt-4 flex flex-wrap gap-2">
              {system.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </ul>
            {system.notes && (
              <ul className="mt-5 max-w-[68ch] list-disc space-y-2 pl-5 text-muted">
                {system.notes.map((note) => (
                  <li key={note.en}>{note[lang]}</li>
                ))}
              </ul>
            )}
            {system.shots && (
              <div className={`mt-6 grid items-start gap-6 ${system.shots.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {system.shots.map((shot) => (
                  // max-w กันภาพเล็กถูกขยายจนแตก
                  <figure key={shot.file} className={`min-w-0 ${shot.wide ? "sm:col-span-2" : ""}`} style={{ maxWidth: shot.width }}>
                    <a
                      href={`/work/${shot.file}`}
                      target="_blank"
                      rel="noopener"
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
                      <span className="sr-only">{ui.galleryOpen[lang]}</span>
                    </a>
                    <figcaption className="mt-2 text-sm text-muted">{shot.caption[lang]}</figcaption>
                  </figure>
                ))}
              </div>
            )}
            {system.diagram && (
              <div className="mt-6">
                <FlowDiagram flow={system.diagram} lang={lang} title={`${system.name} diagram`} />
                <p className="mt-2 text-xs text-muted md:hidden">{ui.scrollHint[lang]}</p>
              </div>
            )}
            {system.vaultGraph && <KnowledgeGraph caption={ui.graphCaption[lang]} label={ui.graphLabel[lang]} />}
            {pipeline && (
              <PipelineDiagram t={pipeline} lang={lang} caption={ui.diagramCaption[lang]} scrollHint={ui.scrollHint[lang]} className="" />
            )}
          </section>
        );
      })}
    </main>
  );
}
