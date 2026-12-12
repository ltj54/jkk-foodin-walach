import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageAnchors } from "./anchors";
import { languages, type Language } from "./languages";
import { siteUrl } from "./site-config";
import "./globals.css";

const titles = {
  nb: { live: "JKK FoodIn – Hele kaffebønner fra Momentum Coffee", preview: "JKK FoodIn – nettsideskisse", description: "Hele kaffebønner fra familiebrenneriet Momentum Coffee i Polen. JKK FoodIn leverer til privatkunder og bedrifter i Norge." },
  en: { live: "JKK FoodIn – Whole Coffee Beans from Momentum Coffee", preview: "JKK FoodIn – Website Preview", description: "Whole coffee beans from Momentum Coffee, a family-run roastery in Poland. JKK FoodIn supplies homes and businesses in Norway." },
};

export function siteMetadata(language: Language): Metadata {
  const copy = titles[language];
  return {
    title: siteUrl ? copy.live : copy.preview,
    description: copy.description,
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
  };
}

export function localizedAlternates(language: Language, page: "home" | "privacy"): Metadata {
  if (!siteUrl) return {};
  return { alternates: {
    canonical: languages[language][page],
    languages: { nb: languages.nb[page], en: languages.en[page], "x-default": languages.nb[page] },
  } };
}

export function SiteDocument({ children, language }: Readonly<{ children: ReactNode; language: Language }>) {
  return <html lang={language}><body id={pageAnchors.top}>{children}</body></html>;
}
