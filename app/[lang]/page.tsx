import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, profile, type Locale } from "@/content/profile";
import { systems } from "@/content/systems";
import { ui } from "@/content/ui";
import { workItems } from "@/content/work";
import { OrbitHero } from "@/components/OrbitHero";
import learn from "@/content/learn.json";

const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 gap-8 border-t border-border/70 py-14 lg:grid lg:grid-cols-[12rem_1fr]">
      <h2 className="mb-6 text-lg font-semibold">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-5xl px-6">
      {/* Hero */}
      <section className="relative py-20 sm:py-28">
        {/* ของตกแต่ง อยู่ในกรอบ hero พอดี (ไม่ล้นใต้ navbar หรือเลยเส้นคั่น) ซ่อนบนจอแคบเพราะจะทับข้อความ */}
        <OrbitHero className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 hidden w-[50vw] [mask-image:linear-gradient(to_right,transparent,#000_55%),linear-gradient(to_bottom,transparent,#000_18%,#000_82%,transparent)] [mask-composite:intersect] md:block" />
        <p className="mb-4 font-mono text-sm text-accent">
          {profile.role[lang]}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {profile.name[lang]}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          {profile.tagline[lang]}
        </p>
        <p className="mt-6 text-sm text-muted">{profile.location[lang]}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={profile.links.find((l) => l.href.startsWith("mailto:"))?.href}
            className="inline-block rounded-lg bg-accent px-4 py-2 text-sm text-bg transition-opacity hover:opacity-90"
          >
            {ui.contactCta[lang]}
          </a>
          <a
            href={profile.links.find((l) => l.label === "LinkedIn")?.href}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-block rounded-lg border border-border px-4 py-2 text-sm transition-colors hover:border-accent/50"
          >
            LinkedIn ↗
          </a>
          <a
            href={`/${lang}/download`}
            className="inline-block rounded-lg border border-border px-4 py-2 text-sm transition-colors hover:border-accent/50"
          >
            {ui.resumePdf[lang]} ↓
          </a>
        </div>
      </section>

      {/* About */}
      <Section id="about" title={ui.sections.about[lang]}>
        <div className="max-w-[68ch] space-y-4 text-muted">
          {profile.about.map((paragraph, i) => (
            <p key={i}>{paragraph[lang]}</p>
          ))}
        </div>
      </Section>

      {/* ผลงาน — คัดมาบางส่วน ภาพขนาดเท่ากันทุกใบ รายการเต็มอยู่หน้า /work */}
      <Section id="projects" title={ui.sections.projects[lang]}>
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
          {workItems
            .filter((item) => item.home)
            .map((item) => {
              const system = systems.find((s) => s.slug === item.slug);
              const shot = system?.shots?.find((s) => s.file === item.cover) ?? system?.shots?.[0];
              return (
                system &&
                shot && (
                  <li key={item.slug}>
                    <Link href={`/${lang}/work/${item.slug}`} className="group block">
                      <Image
                        src={`/work/${shot.file}`}
                        width={shot.width}
                        height={shot.height}
                        sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                        alt=""
                        className="aspect-[16/10] w-full rounded-lg border border-border bg-surface object-cover object-top transition-colors group-hover:border-accent/60"
                      />
                      <h3 className="mt-3 font-medium group-hover:text-accent">{system.name}</h3>
                      <p className="mt-0.5 text-sm text-muted">{item.line[lang]}</p>
                    </Link>
                  </li>
                )
              );
            })}
        </ul>
        <Link href={`/${lang}/work`} className="mt-8 inline-block text-accent hover:underline">
          {ui.workAll[lang]} →
        </Link>
      </Section>

      {/* Experience */}
      <Section id="experience" title={ui.sections.experience[lang]}>
        <div className="space-y-12">
          {profile.experience.map((job, i) => (
            <article key={i}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-medium">{job.role[lang]}</h3>
                <span className="text-muted">{job.company[lang]}</span>
              </div>
              <p className="mt-1 font-mono text-xs text-muted">
                {job.period[lang]}
              </p>
              {job.previousRoles?.map((prev) => (
                <p key={prev.period.en} className="mt-1 text-sm text-muted">
                  {ui.previously[lang]} {prev.role[lang]}{" "}
                  <span className="font-mono text-xs">({prev.period[lang]})</span>
                </p>
              ))}
              <p className="mt-4 max-w-[68ch] text-muted">{job.summary[lang]}</p>
              <ul className="mt-4 max-w-[68ch] space-y-2 text-muted">
                {job.highlights.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <span aria-hidden className="mt-[0.62em] size-1 shrink-0 rounded-full bg-accent" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">{job.stack.join(", ")}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* AI ในกระบวนการทำงาน */}
      <Section id="ai" title={ui.sections.ai[lang]}>
        <p className="max-w-[68ch] text-muted">{ui.aiLead[lang]}</p>
        <dl className="mt-6 divide-y divide-border/60 border-y border-border/60">
          {systems
            .find((s) => s.slug === "ai-development")
            ?.uses?.slice(0, 6)
            .map((use) => (
              <div key={use.name.en} className="grid gap-x-6 gap-y-0.5 py-3.5 sm:grid-cols-[13rem_1fr]">
                <dt className="font-medium">{use.name[lang]}</dt>
                <dd className="text-muted">{use.text[lang]}</dd>
              </div>
            ))}
        </dl>
        <Link href={`/${lang}/work/ai-development`} className="mt-5 inline-block text-accent hover:underline">
          {ui.aiAll[lang]} →
        </Link>
      </Section>

      {/* Skills */}
      <Section id="skills" title={ui.sections.skills[lang]}>
        <dl className="space-y-6">
          {profile.skills.map((group, i) => (
            <div key={i} className="sm:flex sm:gap-6">
              <dt className="mb-2 shrink-0 text-sm font-medium sm:mb-0 sm:w-44">
                {group.title[lang]}
              </dt>
              <dd className="flex-1">
                <p className="text-muted">{group.items.join(", ")}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* การศึกษาและคุณวุฒิ */}
      <Section id="background" title={ui.sections.background[lang]}>
        <dl className="space-y-6">
          <div className="sm:flex sm:gap-6">
            <dt className="mb-2 shrink-0 text-sm text-muted sm:mb-0 sm:w-44">
              {ui.education[lang]}
            </dt>
            <dd className="flex-1 space-y-3">
              {profile.education.map((item, i) => (
                <div key={i}>
                  <p className="text-sm font-medium">{item.school[lang]}</p>
                  <p className="text-sm text-muted">
                    {item.degree[lang]}{" "}
                    <span className="font-mono text-xs whitespace-nowrap">
                      ({item.period[lang]})
                    </span>
                  </p>
                </div>
              ))}
            </dd>
          </div>

          <div className="sm:flex sm:gap-6">
            <dt className="mb-2 shrink-0 text-sm text-muted sm:mb-0 sm:w-44">
              {ui.certifications[lang]}
            </dt>
            <dd className="flex-1">
              {/* Microsoft Learn มี 185 รายการ ลิสต์หมดคือ noise — โชว์หลักสูตรตามแนวข้อสอบ
                  ซึ่งเป็นชั้นที่มีน้ำหนักจริง แล้วสรุปที่เหลือเป็นตัวเลข */}
              <p className="text-sm font-medium">{ui.microsoftLearn[lang]}</p>
              <p className="mt-3 text-sm text-muted">
                {ui.learnCourses[lang]}
              </p>
              <ul className="mt-1.5 space-y-1.5 text-sm text-muted">
                {learn.courses.map((course) => (
                  <li key={course} className="flex gap-2">
                    <span aria-hidden className="mt-[0.62em] size-1 shrink-0 rounded-full bg-muted/50" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-sm font-medium">{ui.googleCloud[lang]}</p>
              {/* 16 รายการเรียงเต็มกินพื้นที่มากกว่าน้ำหนักที่ควรมี — สรุปเป็นบรรทัดเดียว
                  รายการเต็มยังตรวจได้จากลิงก์ verify ด้านล่าง */}
              <p className="mt-1 text-sm text-muted">
                {ui.googleCloudSummary[lang]}
              </p>
              <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="text-muted">{ui.verifyAt[lang]}</span>
                {profile.credentialProfiles.map((p) => (
                  <a
                    key={p.label}
                    href={p.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-accent hover:underline"
                  >
                    {p.label} ↗
                  </a>
                ))}
              </p>
            </dd>
          </div>

          <div className="sm:flex sm:gap-6">
            <dt className="mb-2 shrink-0 text-sm text-muted sm:mb-0 sm:w-44">
              {ui.languages[lang]}
            </dt>
            <dd className="flex-1">
              <ul className="space-y-1.5 text-sm text-muted">
                {profile.languages.map((item, i) => (
                  <li key={i}>
                    <span className="text-fg">{item.name[lang]}:</span>{" "}
                    {item.level[lang]}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </Section>

      {/* Contact */}
      <Section id="contact" title={ui.sections.contact[lang]}>
        <p className="text-muted">{ui.contactLead[lang]}</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          <li>
            <a
              href={`/${lang}/download`}
              className="inline-block rounded-lg border border-border px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {ui.resumePdf[lang]}
            </a>
          </li>
          {profile.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer noopener"
                // อีเมลคือปลายทางที่เว็บนี้อยากให้กด จึงเป็นปุ่มทึบใบเดียว ที่เหลือเป็นเส้นขอบ
                className={`inline-block rounded-lg px-4 py-2 text-sm transition-colors ${
                  link.href.startsWith("mailto:")
                    ? "bg-accent text-bg hover:opacity-90"
                    : "border border-border hover:border-accent hover:text-accent"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
