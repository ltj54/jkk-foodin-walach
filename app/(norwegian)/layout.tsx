import type { ReactNode } from "react";
import { SiteDocument, siteMetadata } from "../site-document";

export const metadata = siteMetadata("nb");

export default function NorwegianLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteDocument language="nb">{children}</SiteDocument>;
}
