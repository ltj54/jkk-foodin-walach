import Image from "next/image";
import Link from "next/link";
import { pageAnchors } from "./anchors";
import { BusinessContact } from "./business-contact";
import { AddCoffee, Cart, CartProvider } from "./cart-preview";
import { contactEmail } from "./contact";
import { ContactEmail } from "./contact-email";
import { PackagingPreview } from "./packaging-preview";
import { homeCopy } from "./home-copy";
import { languages, type Language } from "./languages";
import { siteUrl } from "./site-config";
import blackGoldPhoto from "./assets/black-gold.webp";
import coffeeinaPhoto from "./assets/coffeeina.webp";
import harmoniaPhoto from "./assets/harmonia.webp";
import logo from "./assets/jkk-logo.webp";
import ltjBadge from "./assets/ltj-forsterkermerke.svg";
import synergiaPhoto from "./assets/synergia.webp";
import espresso from "./espresso.webp";
import espressoMobile from "./espresso-mobile.webp";

const withdrawalForm = "https://signform.no/dss/statlige-blanketter?id=6174&task=form.downloadFile";

const coffees = [
  {
    slug: "black-gold",
    name: "Black Gold",
    vippsPrice: 360,
    photo: blackGoldPhoto,
  },
  {
    slug: "harmonia",
    name: "Harmonia",
    vippsPrice: 360,
    photo: harmoniaPhoto,
  },
  {
    slug: "synergia",
    name: "Synergia",
    vippsPrice: 350,
    photo: synergiaPhoto,
  },
  {
    slug: "coffeeina",
    name: "Coffeeina",
    vippsPrice: 330,
    photo: coffeeinaPhoto,
  },
] as const;

const languageOptions = [
  { language: "nb", label: "NO", name: "Norsk" },
  { language: "en", label: "EN", name: "English" },
] as const;

export function Home({ language }: Readonly<{ language: Language }>) {
  const copy = homeCopy[language];
  const delivery = copy.deliveryAndReturns;
  const structuredData = siteUrl && language === "nb" ? {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: "JKK FoodIn", url: siteUrl },
      {
        "@type": "Organization",
        name: "JKK FoodIn",
        legalName: "JKK FoodIn Walach",
        url: siteUrl,
        logo: new URL(logo.src, siteUrl).href,
        email: contactEmail,
      },
    ],
  } : undefined;
  return (
    <CartProvider products={coffees.map(({ slug, name, vippsPrice }) => ({ slug, name, vippsPrice }))}>
      {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll("<", String.raw`\u003c`) }} />}
      <a className="skip" href={`#${pageAnchors.content}`}>{copy.skip}</a>
      <p className="site-wip"><strong>WIP</strong> <span>{copy.workInProgress}</span></p>
      <header className="site-header">
        <div className="wrap topbar">
          <div className="brand-preview">
            <a className="brand" href={`#${pageAnchors.top}`} aria-describedby="brand-tagline">
              <Image className="brand-logo" src={logo} alt="JKK FoodIn" />
            </a>
            <span className="brand-tagline" id="brand-tagline" role="tooltip">{copy.tagline}</span>
          </div>
          <nav className="main-nav" aria-label={copy.menu}>
            <a href={`#${pageAnchors.coffee}`}>{copy.coffee}</a>
            <a href={`#${pageAnchors.business}`}>{copy.business}</a>
            <a href={`#${pageAnchors.about}`}>{copy.about}</a>
          </nav>
          <div className="topbar-tools">
            <nav className="language-picker" aria-label={copy.language}>
              {languageOptions.map((option) => (
                <Link key={option.language} href={languages[option.language].home} lang={option.language} hrefLang={option.language} aria-label={`${option.label} – ${option.name}`} aria-current={language === option.language ? "page" : undefined}>
                  {option.label}
                </Link>
              ))}
            </nav>
            <Cart language={language} formId={siteUrl ? process.env.FORMSPREE_ORDER_FORM_ID?.trim() : undefined} />
          </div>
        </div>
      </header>
      <main id={pageAnchors.content} tabIndex={-1}>
        <section className="wrap hero" aria-labelledby="overskrift">
          <div className="hero-copy">
            <p className="eyebrow">Momentum Coffee</p>
            <h1 id="overskrift">{copy.heading}</h1>
            <p className="hero-intro">{copy.intro}</p>
            <a className="action jump" href={`#${pageAnchors.coffee}`}>
              {copy.explore} <span aria-hidden="true">↘</span>
            </a>
          </div>
          <picture className="hero-photo">
            <source
              media="(max-width: 43.75rem)"
              srcSet={`${espressoMobile.src} ${espressoMobile.width}w, ${espresso.src} ${espresso.width}w`}
              sizes="93vw"
            />
            <Image src={espresso} alt={copy.photo} loading="eager" fetchPriority="high" />
          </picture>
        </section>
        <section className="wrap business" id={pageAnchors.business} aria-labelledby="bedrift-tittel">
          <div>
            <h2 id="bedrift-tittel">{copy.businessHeading}</h2>
            <p>{copy.businessIntro}</p>
          </div>
          <BusinessContact language={language} formId={siteUrl ? process.env.FORMSPREE_BUSINESS_FORM_ID?.trim() : undefined} />
        </section>
        <section className="wrap order-info" id={pageAnchors.order} aria-labelledby="bestilling-tittel">
          <div>
            <h2 id="bestilling-tittel">{copy.orderHeading}</h2>
            <p>{copy.orderIntro}</p>
            <p><strong>{copy.deliveryTitle}</strong>{" "}{copy.deliveryTerms}</p>
            <details className="info-details">
              <summary>{delivery.heading}</summary>
              <p>{delivery.dispatch}</p>
              <p>{delivery.voluntaryReturns}</p>
              <p><strong>{delivery.returnAddress}</strong>{" · "}JKK FoodIn Walach, Hesteskoen 9, 3647 Hvittingfoss</p>
              <p>{delivery.withdrawal}</p>
              <p><ContactEmail language={language} />{" · "}<a href={withdrawalForm} hrefLang="nb">{delivery.form}</a></p>
              <p>{delivery.complaint}</p>
            </details>
          </div>
        </section>
        <section className="wrap selection" id={pageAnchors.coffee} aria-labelledby="kaffe-tittel">
          <div className="section-heading">
            <h2 id="kaffe-tittel">{copy.selection}</h2>
            <p>{copy.selectionIntro}</p>
          </div>
          <ul className="range">
            {coffees.map((coffee) => (
              <li className="coffee" key={coffee.slug}>
                <div className="coffee-art">
                  <PackagingPreview language={language} slug={coffee.slug} name={coffee.name} front={coffee.photo} />
                </div>
                <div className="coffee-copy">
                  <h3>{coffee.name}</h3>
                  <p className="coffee-taste">{copy.products[coffee.slug].taste}</p>
                  <p>{copy.products[coffee.slug].description}</p>
                  <p className="blend">{copy.products[coffee.slug].blend}</p>
                  <p className="coffee-price">
                    <strong>{coffee.vippsPrice}&nbsp;{copy.currency}</strong>
                    <span>1&nbsp;kg</span>
                  </p>
                  <AddCoffee language={language} product={{ slug: coffee.slug, name: coffee.name, vippsPrice: coffee.vippsPrice }} />
                </div>
              </li>
            ))}
          </ul>
          <details className="info-details">
            <summary>{copy.productDetails}</summary>
            {copy.productDetailsText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </details>
        </section>
        <section className="about" id={pageAnchors.about} aria-labelledby="om-tittel">
          <div className="wrap about-inner">
            <h2 id="om-tittel">{copy.about}</h2>
            <div className="about-copy">
              {copy.aboutText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <address className="company-details" id={pageAnchors.contact}>
          <span>{copy.importer}</span>
          <span className="brand">JKK FoodIn Walach</span>
          <span>Hesteskoen 9<br />3647 Hvittingfoss, {copy.country}</span>
          <span>{copy.registration}{" "}938&nbsp;706&nbsp;883</span>
          <ContactEmail language={language} />
        </address>
        <div className="footer-links">
          <Link href={languages[language].privacy}>{copy.privacy}</Link>
          {!siteUrl && <span className="footer-note">{copy.preview}</span>}
          <a className="footer-credit" href="https://www.ltj-production.no/" target="_blank" rel="noopener noreferrer">
            <Image src={ltjBadge} alt="LTJ Production" />
          </a>
        </div>
      </footer>
    </CartProvider>
  );
}
