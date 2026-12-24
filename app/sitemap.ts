import type { MetadataRoute } from "next";
import { locales } from "@/content/profile";

const SITE = "https://jerateeps-dev.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work"].flatMap((path) =>
    locales.map((lang) => ({
      url: `${SITE}/${lang}${path}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${SITE}/${l}${path}`])),
      },
    })),
  );
}
