import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageAnchors } from "./anchors";
import "./globals.css";

export const metadata: Metadata = {
  title: "JKK FoodIn – nettsideskisse",
  description: "Et foreløpig forslag til hvordan JKK FoodIn kan presentere kaffe fra Polen i Norge.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="nb"><body id={pageAnchors.top}>{children}</body></html>;
}
