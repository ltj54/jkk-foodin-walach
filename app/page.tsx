import Image from "next/image";
import { pageAnchors } from "./anchors";
import { CartPreview } from "./cart-preview";
import { ContactForm } from "./contact-form";
import blackGoldPhoto from "./assets/black-gold.webp";
import coffeeinaPhoto from "./assets/coffeeina.webp";
import logo from "./assets/jkk-logo.webp";
import vippsQr from "./assets/vipps-qr.png";
import espresso from "./espresso.webp";

const vippsUrl = "https://qr.vipps.no/vp/cNrbz9kcM";

const coffees = [
  {
    name: "Coffeeina",
    blend: "100 % robusta",
    description: "Kraftig aroma og høyt koffeininnhold. Passer til espresso og kaffe med melk.",
    color: "rust",
    vippsPrice: 330,
    photo: coffeeinaPhoto,
  },
  {
    name: "Synergia",
    blend: "50 % arabika · 50 % robusta",
    description: "Fyldig kropp og crema som holder seg. God til espresso og kaffe med melk.",
    color: "umber",
    vippsPrice: 360,
    photo: null,
  },
  {
    name: "Black Gold",
    blend: "100 % arabika",
    description: "Intens aroma, mild smak og lav syrlighet.",
    color: "gold",
    vippsPrice: 360,
    photo: blackGoldPhoto,
  },
  {
    name: "Harmonia",
    blend: "70 % arabika · 30 % robusta",
    description: "Fyldig smak og balansert styrke. Passer godt til kaffe med melk.",
    color: "olive",
    vippsPrice: 360,
    photo: null,
  },
] as const;

export default function Home() {
  return (
    <>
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
            <a href={`#${pageAnchors.about}`}>Om oss</a>
            <a href={`#${pageAnchors.contact}`}>Kontakt</a>
          </nav>
          <div className="topbar-tools">
            <fieldset className="language-picker" aria-label="Språk">
              <span aria-current="true" title="Norsk">NO</span>
              <button type="button" disabled aria-label="Engelsk, kommer senere" title="Engelsk kommer senere">EN?</button>
              <button type="button" disabled aria-label="Polsk, kommer senere" title="Polsk kommer senere">PL?</button>
            </fieldset>
            <CartPreview />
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
          <div className="hero-photo">
            <Image src={espresso} alt="Espresso med gyllen crema, servert i en lys kopp" sizes="(max-width: 700px) 100vw, 55vw" preload />
          </div>
        </section>
        <section className="wrap vipps-preview" id={pageAnchors.vipps} aria-labelledby="vipps-tittel">
          <div>
            <h2 id="vipps-tittel">Se kaffeutvalget i Vipps</h2>
            <a className="action" href={vippsUrl}>Åpne Vipps</a>
            <p className="vipps-scan-hint">Ser du siden på PC? Skann koden med mobilkameraet.</p>
          </div>
          <Image className="vipps-qr" src={vippsQr} alt="Vipps-QR-kode for menyen til JKK FoodIn Coffee" />
        </section>
        <section className="wrap selection" id={pageAnchors.coffee} aria-labelledby="kaffe-tittel">
          <div className="section-heading">
            <h2 id="kaffe-tittel">Kaffeutvalget</h2>
            <p>Brente, hele kaffebønner</p>
          </div>
          <ul className="range">
            {coffees.map((coffee) => (
              <li className="coffee" key={coffee.name}>
                <div className="coffee-art" data-color={coffee.color}>
                  {coffee.photo ? (
                    <Image className="coffee-photo" src={coffee.photo} alt={`Momentum Coffee-pose med ${coffee.name}`} />
                  ) : (
                    <>
                      <span className="bean bean-left" aria-hidden="true" />
                      <span className="bean bean-right" aria-hidden="true" />
                    </>
                  )}
                </div>
                <div className="coffee-copy">
                  <h3>{coffee.name}</h3>
                  <p className="blend">{coffee.blend}</p>
                  <p>{coffee.description}</p>
                  <p className="coffee-price">
                    <strong>{coffee.vippsPrice}&nbsp;kr</strong>
                    <span>1&nbsp;kg</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="selection-note">Posestørrelser og priser fra Vipps.</p>
        </section>
        <section className="about" id={pageAnchors.about} aria-labelledby="om-tittel">
          <div className="wrap about-inner">
            <h2 id="om-tittel">Vennskapet bak kaffen</h2>
            <p>
              Momentum Coffee er et familiedrevet kaffebrenneri i Polen, drevet av
              nære venner av Kazimierz Walach. Gjennom JKK FoodIn bringer han
              kaffen deres til Norge.
            </p>
          </div>
        </section>
        <ContactForm />
      </main>
      <footer className="wrap footer">
        <address className="company-details">
          <span>Importør og distributør i Norge:</span>
          <span className="brand">JKK FoodIn Walach</span>
          <span>Hesteskoen 9<br />3647 Hvittingfoss, Norge</span>
          <span>Org.nr.: 938&nbsp;706&nbsp;883</span>
        </address>
        <span className="footer-note">Nettsideskisse til gjennomgang</span>
      </footer>
    </>
  );
}
