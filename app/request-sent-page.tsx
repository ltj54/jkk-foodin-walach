import type { Metadata } from "next";
import Link from "next/link";
import { ClearConfirmedCart } from "./clear-confirmed-cart";
import { languages, type Language } from "./languages";

const confirmationCopy = {
  nb: { heading: "Forespørselen er sendt", reply: "Vi svarer på e-postadressen du oppga.", home: "Tilbake til forsiden" },
  en: { heading: "Your request has been sent", reply: "We’ll reply to the email address you provided.", home: "Back to homepage" },
};

export function confirmationMetadata(language: Language): Metadata {
  return { title: `${confirmationCopy[language].heading} – JKK FoodIn`, robots: { index: false, follow: false } };
}

export function RequestSentPage({ language }: Readonly<{ language: Language }>) {
  const copy = confirmationCopy[language];
  return (
    <main className="wrap content-page">
      <ClearConfirmedCart />
      <h1>{copy.heading}</h1>
      <p>{copy.reply}</p>
      <Link className="action" href={languages[language].home}>{copy.home}</Link>
    </main>
  );
}
