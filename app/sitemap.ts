import type { MetadataRoute } from "next";
import { locales } from "@/content/profile";
import { systems } from "@/content/systems";

const SITE = "https://jerateeps-dev.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", ...systems.map((s) => `/work/${s.slug}`)].flatMap((path) =>
    locales.map((lang) => ({
      url: `${SITE}/${lang}${path}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${SITE}/${l}${path}`])),
      },
    })),
  );
}
