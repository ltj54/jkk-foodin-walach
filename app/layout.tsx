import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageAnchors } from "./anchors";
import { siteUrl } from "./site-config";
import "./globals.css";

export const metadata: Metadata = {
  title: siteUrl ? "JKK FoodIn – Hele kaffebønner fra Momentum Coffee" : "JKK FoodIn – nettsideskisse",
  description: "Hele kaffebønner fra familiebrenneriet Momentum Coffee i Polen. JKK FoodIn leverer til privatkunder og bedrifter i Norge.",
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
};

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="nb"><body id={pageAnchors.top}>{children}</body></html>;
}
