import type { MetadataRoute } from "next";
import { languages } from "./languages";
import { siteUrl } from "./site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const norwegianHome = new URL(languages.nb.home, siteUrl).href;
  const englishHome = new URL(languages.en.home, siteUrl).href;
  const alternates = { languages: { nb: norwegianHome, en: englishHome, "x-default": norwegianHome } };

  return [
    { url: norwegianHome, alternates },
    { url: englishHome, alternates },
  ];
}
