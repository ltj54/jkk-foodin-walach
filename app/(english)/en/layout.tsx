import type { ReactNode } from "react";
import { SiteDocument, siteMetadata } from "../../site-document";

export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteDocument language="en">{children}</SiteDocument>;
}
