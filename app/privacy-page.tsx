import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "./contact";
import { languages, type Language } from "./languages";
import { localizedAlternates } from "./site-document";

const privacyCopy = {
  nb: {
    heading: "Personvern", home: "Tilbake til forsiden",
    contact: "JKK FoodIn Walach (org.nr. 938 706 883) er behandlingsansvarlig. Du kan kontakte oss på",
    purpose: "Vi trenger navn, e-post, adresse og varevalg for å avtale og gjennomføre kjøpet. Mobilnummer er valgfritt og kan brukes til å kontakte deg om bestillingen eller leveringen. Vi bruker kontaktopplysninger og meldinger fra bedrifter for å svare på forespørsler. Grunnlaget er vår berettigede interesse i å følge opp henvendelser.",
    services: "Formspree mottar skjemainnsendinger, videresender dem til JKK FoodIn på e-post og lagrer en kopi til vi sletter den. Vipps håndterer betalingen, og fraktselskapet får opplysningene som trengs for å levere.",
    previewHost: "GitHub Pages logger IP-adressen ved besøk av sikkerhetshensyn.",
    productionHost: "Nettstedet driftes på webhotell hos Domeneshop.",
    cart: "Handlekurven lagrer varevalg og antall i nettleseren til du fjerner varene eller sletter nettleserdataene.",
    retention: "Lagringstiden hos oss avhenger av om henvendelsen er avsluttet og hva som trengs for å følge opp kjøp og reklamasjoner. Vi oppbevarer regnskapsopplysninger så lenge bokføringsreglene krever.",
    rights: "Du kan be om innsyn, retting, sletting, begrensning eller å få opplysningene utlevert der det gjelder. Du kan protestere mot behandling basert på berettiget interesse og klage til",
    authority: "Datatilsynet",
  },
  en: {
    heading: "Privacy notice", home: "Back to homepage",
    contact: "JKK FoodIn Walach (organisation no. 938 706 883) is the data controller. You can contact us at",
    purpose: "We need your name, email address, delivery address and selected items to arrange and fulfil your order. Providing your mobile number is optional. We may use it to contact you about your order or delivery. We use contact details and messages from businesses to respond to enquiries. Our legal basis for following up on enquiries is our legitimate interest in doing so.",
    services: "Formspree receives form submissions, forwards them to JKK FoodIn by email and stores a copy until we delete it. Vipps handles payments. The carrier receives the information it needs to deliver your order.",
    previewHost: "GitHub Pages logs visitors’ IP addresses for security purposes.",
    productionHost: "This website is hosted by Domeneshop.",
    cart: "Your cart stores your chosen items and quantities in your browser until you remove the items or clear your browsing data.",
    retention: "How long we retain your information depends on whether the enquiry has been closed and what we need to follow up on purchases and complaints. We retain accounting records for as long as bookkeeping rules require.",
    rights: "Where applicable, you can request access to your data, correction, deletion, restriction or a copy of your data. You can object to processing based on legitimate interest and complain to",
    authority: "the Norwegian Data Protection Authority",
  },
};

export function privacyMetadata(language: Language): Metadata {
  return { title: `${privacyCopy[language].heading} – JKK FoodIn`, ...localizedAlternates(language, "privacy") };
}

export function PrivacyPage({ language }: Readonly<{ language: Language }>) {
  const copy = privacyCopy[language];
  return (
    <main className="wrap content-page">
      <Link href={languages[language].home}>← {copy.home}</Link>
      <h1>{copy.heading}</h1>
      <p>{copy.contact}{" "}<a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
      <p>{copy.purpose}</p>
      <p>{copy.services}</p>
      {process.env.SITE_ON_GITHUB_PAGES === "1" && <p>{copy.previewHost}</p>}
      {process.env.JKK_DOMENESHOP_BUILD === "1" && <p>{copy.productionHost}</p>}
      <p>{copy.cart}</p>
      <p>{copy.retention}</p>
      <p>{copy.rights}{" "}<a href="https://www.datatilsynet.no/">{copy.authority}</a>.</p>
    </main>
  );
}
