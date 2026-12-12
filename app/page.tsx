import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageAnchors } from "./anchors";
import { BusinessContact } from "./business-contact";
import { AddCoffee, Cart, CartProvider } from "./cart-preview";
import { contactEmail } from "./contact";
import { PackagingPreview } from "./packaging-preview";
import { formUrl, siteUrl } from "./site-config";
import blackGoldPhoto from "./assets/black-gold.webp";
import coffeeinaPhoto from "./assets/coffeeina.webp";
import harmoniaPhoto from "./assets/harmonia.webp";
import logo from "./assets/jkk-logo.webp";
import synergiaPhoto from "./assets/synergia.webp";
import espresso from "./espresso.webp";
import espressoMobile from "./espresso-mobile.webp";

export const metadata: Metadata = siteUrl ? { alternates: { canonical: "/" } } : {};

const contactLink = `mailto:${contactEmail}`;

const coffees = [
  {
    slug: "black-gold",
    name: "Black Gold",
    blend: "100 % arabika",
    taste: "Mild og lite syrlig",
    description: "Rik aroma fra brente arabikabønner.",
    vippsPrice: 360,
    photo: blackGoldPhoto,
  },
  {
    slug: "harmonia",
    name: "Harmonia",
    blend: "70 % arabika · 30 % robusta",
    taste: "Balansert og fyldig",
    description: "Passer godt til kaffe med melk.",
    vippsPrice: 360,
    photo: harmoniaPhoto,
  },
  {
    slug: "synergia",
    name: "Synergia",
    blend: "50 % arabika · 50 % robusta",
    taste: "Fyldig med god crema",
    description: "God til espresso og kaffe med melk.",
    vippsPrice: 360,
    photo: synergiaPhoto,
  },
  {
    slug: "coffeeina",
    name: "Coffeeina",
    blend: "100 % robusta",
    taste: "Kraftig aroma",
    description: "Passer til espresso og kaffe med melk.",
    vippsPrice: 330,
    photo: coffeeinaPhoto,
  },
] as const;

export default function Home() {
  return (
    <CartProvider products={coffees.map(({ slug, name, vippsPrice }) => ({ slug, name, vippsPrice }))}>
      <a className="skip" href={`#${pageAnchors.content}`}>Gå til hovedinnhold</a>
      <header className="site-header">
        <div className="wrap topbar">
          <div className="brand-preview">
            <a className="brand" href={`#${pageAnchors.top}`} aria-describedby="brand-tagline">
              <Image className="brand-logo" src={logo} alt="JKK FoodIn" />
            </a>
            <span className="brand-tagline" id="brand-tagline" role="tooltip">God kaffe. En bedre hverdag.</span>
          </div>
          <nav aria-label="Hovedmeny">
            <a href={`#${pageAnchors.coffee}`}>Kaffen</a>
            <a href={`#${pageAnchors.business}`}>Bedrift</a>
            <a href={`#${pageAnchors.about}`}>Om oss</a>
          </nav>
          <div className="topbar-tools">
            <fieldset className="language-picker" aria-label="Språk">
              <span aria-current="true" title="Norsk">NO</span>
              <button type="button" disabled aria-label="Engelsk, kommer senere" title="Engelsk kommer senere">EN</button>
            </fieldset>
            <Cart formId={formUrl ? process.env.ORDER_FORM_ID?.trim() : undefined} formUrl={formUrl} />
          </div>
        </div>
      </header>
      <main id={pageAnchors.content} tabIndex={-1}>
        <section className="wrap hero" aria-labelledby="overskrift">
          <div className="hero-copy">
            <p className="eyebrow">Momentum Coffee</p>
            <h1 id="overskrift">Kaffe fra et familie&shy;brenneri i&nbsp;Polen</h1>
            <p className="hero-intro">
              Fire kaffer fra Momentum Coffee, importert til Norge av JKK FoodIn.
            </p>
            <a className="action jump" href={`#${pageAnchors.coffee}`}>
              Utforsk kaffen <span aria-hidden="true">↘</span>
            </a>
          </div>
          <picture className="hero-photo">
            <source
              media="(max-width: 43.75rem)"
              srcSet={`${espressoMobile.src} ${espressoMobile.width}w, ${espresso.src} ${espresso.width}w`}
              sizes="93vw"
            />
            <Image src={espresso} alt="Espresso med gyllen crema, servert i en lys kopp" loading="eager" fetchPriority="high" />
          </picture>
        </section>
        <section className="wrap business" id={pageAnchors.business} aria-labelledby="bedrift-tittel">
          <div>
            <h2 id="bedrift-tittel">Kaffe til bedriften</h2>
            <p>
              Vi leverer hele kaffebønner i 1 kg-poser til restauranter, kafeer, kontorer og andre bedrifter.
              Ta kontakt for et uforpliktende tilbud eller en prat om samarbeid.
            </p>
          </div>
          <BusinessContact formId={formUrl ? process.env.BUSINESS_FORM_ID?.trim() : undefined} formUrl={formUrl} />
        </section>
        <section className="wrap order-info" id={pageAnchors.order} aria-labelledby="bestilling-tittel">
          <div>
            <h2 id="bestilling-tittel">Slik bestiller du</h2>
            <p>Legg kaffen i handlekurven. Når vi mottar forespørselen, bekrefter vi totalprisen og sender deg en betalingslenke fra Vipps. Du kan betale med Vipps eller kort.</p>
            <p><strong>Frakt i Norge.</strong> Maks 200 kr til og med 6 kg. Fri frakt over 6 kg.</p>
          </div>
        </section>
        <section className="wrap selection" id={pageAnchors.coffee} aria-labelledby="kaffe-tittel">
          <div className="section-heading">
            <h2 id="kaffe-tittel">Kaffeutvalget</h2>
            <p>Hele kaffebønner fra mild til kraftig smak</p>
          </div>
          <ul className="range">
            {coffees.map((coffee) => (
              <li className="coffee" key={coffee.slug}>
                <div className="coffee-art">
                  <PackagingPreview slug={coffee.slug} name={coffee.name} front={coffee.photo} />
                </div>
                <div className="coffee-copy">
                  <h3>{coffee.name}</h3>
                  <p className="coffee-taste">{coffee.taste}</p>
                  <p>{coffee.description}</p>
                  <p className="blend">{coffee.blend}</p>
                  <p className="coffee-price">
                    <strong>{coffee.vippsPrice}&nbsp;kr</strong>
                    <span>1&nbsp;kg</span>
                  </p>
                  <AddCoffee product={{ slug: coffee.slug, name: coffee.name, vippsPrice: coffee.vippsPrice }} />
                </div>
              </li>
            ))}
          </ul>
          <details className="coffee-labels">
            <summary>Produktopplysninger</summary>
            <p>Brente, hele kaffebønner. Nettovekt 1 kg per pose. Blandingen står på hvert produktkort.</p>
            <p>Produsert i Polen av Momentum Sp. z o.o., Boczna 4, 83-010 Straszyn. JKK FoodIn Walach er importør i Norge.</p>
            <p>Se toppen av posen for best før-dato. Emballasjen sorteres som restavfall.</p>
          </details>
        </section>
        <section className="about" id={pageAnchors.about} aria-labelledby="om-tittel">
          <div className="wrap about-inner">
            <h2 id="om-tittel">Om oss</h2>
            <div className="about-copy">
              <p>
                Kaffen vår brennes av vennene våre hos Momentum Coffee, et familiedrevet brenneri i Polen.
                Vi i JKK FoodIn importerer og distribuerer kaffen i Norge.
              </p>
              <p>
                Vi setter pris på tradisjonelt håndverk. Hos Momentum får bønnene den tiden de trenger.
                Brenneriet følger brenningen tett og kontrollerer kvaliteten jevnlig.
              </p>
              <p>
                Målet vårt er å gjøre kaffe av høy kvalitet tilgjengelig til en pris som tåler
                sammenligning med prisene i dagligvarebutikkene.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <address className="company-details" id={pageAnchors.contact}>
          <span>Importør og distributør i Norge:</span>
          <span className="brand">JKK FoodIn Walach</span>
          <span>Hesteskoen 9<br />3647 Hvittingfoss, Norge</span>
          <span>Org.nr.: 938&nbsp;706&nbsp;883</span>
          <a href={contactLink}>{contactEmail}</a>
        </address>
        <div className="footer-links">
          <Link href="/personvern/">Personvern</Link>
          {!siteUrl && <span className="footer-note">Nettsideskisse til gjennomgang</span>}
        </div>
      </footer>
    </CartProvider>
  );
}
