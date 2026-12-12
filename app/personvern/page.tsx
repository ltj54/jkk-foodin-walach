import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "../contact";
import { siteUrl } from "../site-config";

export const metadata: Metadata = { title: "Personvern – JKK FoodIn" };

export default function PrivacyPage() {
  return (
    <main className="wrap content-page">
      <Link href="/">← Tilbake til forsiden</Link>
      <h1>Personvern</h1>
      <p>JKK FoodIn Walach (org.nr. 938 706 883) er behandlingsansvarlig. Du kan kontakte oss på <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
      <p>Vi trenger navn, e-post, adresse og varevalg for å avtale og gjennomføre kjøpet. Mobilnummer er valgfritt og kan brukes til å kontakte deg om bestillingen eller leveringen. Vi bruker kontaktopplysninger og meldinger fra bedrifter for å svare på forespørsler. Grunnlaget er vår berettigede interesse i å følge opp henvendelser.</p>
      <p>Når et skjema er aktivert, videresender FormSubmit.co innsendingen til Gmail og lagrer den i 30 dager. Vipps håndterer betalingen, og fraktselskapet får opplysningene som trengs for å levere.</p>
      {!siteUrl && <p>GitHub Pages logger IP-adressen ved besøk av sikkerhetshensyn.</p>}
      <p>Handlekurven lagrer varevalg og antall i nettleseren til du fjerner varene eller sletter nettleserdataene.</p>
      <p>Lagringstiden hos oss avhenger av om henvendelsen er avsluttet og hva som trengs for å følge opp kjøp og reklamasjoner. Vi oppbevarer regnskapsopplysninger så lenge bokføringsreglene krever.</p>
      <p>Du kan be om innsyn, retting, sletting, begrensning eller å få opplysningene utlevert der det gjelder. Du kan protestere mot behandling basert på berettiget interesse og klage til <a href="https://www.datatilsynet.no/">Datatilsynet</a>.</p>
    </main>
  );
}
