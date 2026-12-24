import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import Link from "next/link";
import "../globals.css";
import { locales, profile, type Locale } from "@/content/profile";
import { ui } from "@/content/ui";
import { LangSwitch } from "@/components/LangSwitch";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Analytics } from "@vercel/analytics/next";

// ตั้ง data-theme ก่อนหน้าแรกวาด ไม่งั้นคนที่เลือกธีมเองจะเห็น light แวบหนึ่งก่อน (flash)
// สตริงคงที่ ไม่มีข้อมูลจากผู้ใช้ปน จึงใส่เป็น inline script ได้
const themeInit = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const sansThai = IBM_Plex_Sans_Thai({
  variable: "--font-sans-thai",
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** เว็บเป็น static ทั้งหมด — สร้างล่วงหน้าทั้งสองภาษาตอน build */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  // Google ตัด title ที่ ~60 อักขระ และแท็บเบราว์เซอร์สั้นกว่านั้นอีก
  // ตำแหน่งกับจำนวนปีจึงอยู่ใน description ไม่ใช่ท้าย title
  const title = `${profile.name[lang]} — Full-stack Developer`;
  const description = `${profile.role[lang]}. ${profile.tagline[lang]}`;

  return {
    metadataBase: new URL("https://jerateeps-dev.vercel.app"),
    title,
    description,
    alternates: {
      canonical: `/${lang}`,
      languages: { th: "/th", en: "/en" },
    },
    openGraph: {
      title,
      description,
      url: `/${lang}`,
      siteName: profile.name[lang],
      locale: lang === "th" ? "th_TH" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const other: Locale = lang === "th" ? "en" : "th";

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${sansThai.variable} ${geistMono.variable} h-full scroll-smooth`}
      // script ด้านล่างเพิ่ม data-theme ก่อน hydrate — attribute บน <html> จึงต่างจากที่ server render ได้
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="font-sans min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only print:hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
        >
          {ui.skipToContent[lang]}
        </a>

        <header className="print:hidden sticky top-0 z-40 border-b border-border/70 bg-bg/80 backdrop-blur">
          <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-6 py-3 text-sm sm:flex-nowrap sm:gap-x-6">
            <Link href={`/${lang}`} className="mr-auto shrink-0 font-mono text-accent">
              jerateeps.dev
            </Link>
            {/* จอแคบเมนูลงบรรทัดที่สอง เห็นครบทุกข้อโดยไม่ต้องเลื่อน */}
            <ul className="order-last flex w-full gap-5 text-muted sm:order-none sm:w-auto">
              {[
                ["work", `/${lang}/work`],
                ["ai", `/${lang}#ai`],
                ["experience", `/${lang}#experience`],
                ["contact", `/${lang}#contact`],
              ].map(([key, href]) => (
                <li key={key}>
                  <Link href={href} className="-mx-2 -my-2.5 inline-block px-2 py-2.5 whitespace-nowrap transition-colors hover:text-fg">
                    {ui.nav[key as keyof typeof ui.nav][lang]}
                  </Link>
                </li>
              ))}
            </ul>
            <LangSwitch to={other} label={ui.switchLangLabel[lang]}>
              {ui.switchLang[lang]}
            </LangSwitch>
            <ThemeToggle toDark={ui.themeToDark[lang]} toLight={ui.themeToLight[lang]} />
          </nav>
        </header>

        {children}

        <footer className="print:hidden mt-auto border-t border-border/70">
          <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-muted">
            <p>
              © {new Date().getFullYear()} {profile.name[lang]}.{" "}
              {ui.builtWith[lang]}
            </p>
          </div>
        </footer>
        {/* Vercel Web Analytics (ฟรี, ไม่ใช้ cookie) — ต้องกด Enable ที่แท็บ Analytics ของโปรเจกต์ด้วย ไม่งั้นไม่เก็บ */}
        <Analytics />
      </body>
    </html>
  );
}
