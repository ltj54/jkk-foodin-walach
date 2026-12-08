import Image from "next/image";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pageAnchors } from "./anchors";
import { CartPreview } from "./cart-preview";
import espresso from "./espresso.webp";

const coffees = [
  {
    name: "Coffeeina",
    blend: "100 % robusta",
    description: "Kraftig aroma og høyt koffeininnhold. Passer til espresso og kaffe med melk.",
    color: "rust",
    vippsPrice: 330,
    preview: { file: "coffeeina.webp", width: 280, height: 420 },
  },
  {
    name: "Synergia",
    blend: "50 % arabika · 50 % robusta",
    description: "Fyldig kropp og crema som holder seg. God til espresso og kaffe med melk.",
    color: "umber",
    vippsPrice: 360,
  },
  {
    name: "Black Gold",
    blend: "100 % arabika",
    description: "Intens aroma, mild smak og lav syrlighet.",
    color: "gold",
    vippsPrice: 360,
    preview: { file: "black-gold.webp", width: 183, height: 275 },
  },
  {
    name: "Harmonia",
    blend: "70 % arabika · 30 % robusta",
    description: "Fyldig smak og balansert styrke. Passer godt til kaffe med melk.",
    color: "olive",
    vippsPrice: 360,
  },
] as const;

async function readLocalPreviewFile(filename: string) {
  if (process.env.NODE_ENV !== "development") return;

  try {
    return await readFile(join(process.cwd(), "private", "forhandsvisning", filename));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}

async function readLocalPreview(filename: string, format: "webp" | "png" = "webp") {
  const data = await readLocalPreviewFile(filename);
  if (data) return `data:image/${format};base64,${data.toString("base64")}`;
}

export default async function Home() {
  const showVippsPrices = process.env.NODE_ENV === "development";
  const [logo, vippsQr, vippsLinkFile, ...products] = await Promise.all([
    readLocalPreview("jkk-logo.webp"),
    readLocalPreview("vipps-qr.png", "png"),
    readLocalPreviewFile("vipps-lenke.txt"),
    ...coffees.map(async (coffee) => {
      const preview = "preview" in coffee ? coffee.preview : undefined;
      const src = preview ? await readLocalPreview(preview.file) : undefined;
      return { ...coffee, photo: preview && src ? { ...preview, src } : undefined };
    }),
  ] as const);
  const vippsLink = vippsLinkFile?.toString("utf8").trim();
  const vippsUrl = vippsLink?.startsWith("https://qr.vipps.no/") ? vippsLink : undefined;
  const vippsOrderLink = vippsUrl ?? (vippsQr ? `#${pageAnchors.vipps}` : undefined);

  return (
    <>
      <a className="skip" href={`#${pageAnchors.content}`}>Gå til hovedinnhold</a>
      <header className="site-header">
        <div className="wrap topbar">
          {logo ? (
            <div className="brand-preview">
              <a className="brand" href={`#${pageAnchors.top}`} aria-describedby="brand-tagline">
                <Image className="brand-logo" src={logo} width={350} height={260} alt="JKK FoodIn" />
              </a>
              <span className="brand-tagline" id="brand-tagline" role="tooltip">God kaffe. En bedre hverdag.</span>
            </div>
          ) : (
            <a className="brand" href={`#${pageAnchors.top}`}>JKK FoodIn</a>
          )}
          <nav aria-label="Hovedmeny">
            <a href={`#${pageAnchors.coffee}`}>Kaffen</a>
            <a href={`#${pageAnchors.about}`}>Om oss</a>
          </nav>
          {vippsOrderLink ? (
            <a className="cart cart-trigger vipps-top-link" href={vippsOrderLink}>Bestill i Vipps</a>
          ) : (
            <CartPreview />
          )}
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
        {(vippsQr || vippsUrl) && (
          <section className="wrap vipps-preview" id={pageAnchors.vipps} aria-labelledby="vipps-tittel">
            <div>
              <h2 id="vipps-tittel">Se kaffeutvalget i Vipps</h2>
              {vippsUrl && <a className="action" href={vippsUrl}>Åpne Vipps</a>}
              {vippsQr && <p>Ser du siden på PC? Skann koden med mobilkameraet.</p>}
            </div>
            {vippsQr && (
              <Image
                className="vipps-qr"
                src={vippsQr}
                width={800}
                height={800}
                alt="Vipps-QR-kode for menyen til JKK FoodIn Coffee"
              />
            )}
          </section>
        )}
        <section className="wrap selection" id={pageAnchors.coffee} aria-labelledby="kaffe-tittel">
          <div className="section-heading">
            <h2 id="kaffe-tittel">Kaffeutvalget</h2>
            <p>Brente, hele kaffebønner</p>
          </div>
          <ul className="range">
            {products.map((coffee) => (
              <li className="coffee" key={coffee.name}>
                <div className="coffee-art" data-color={coffee.color}>
                  {coffee.photo ? (
                    <Image className="coffee-photo" src={coffee.photo.src} width={coffee.photo.width} height={coffee.photo.height} alt={`Momentum Coffee-pose med ${coffee.name}`} />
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
                  {showVippsPrices && (
                    <p className="coffee-price">
                      <strong>{coffee.vippsPrice}&nbsp;kr</strong>
                      <span>1&nbsp;kg</span>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="selection-note">
            {showVippsPrices ? "Posestørrelser og priser fra Vipps." : "Posestørrelser og priser kommer."}
          </p>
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
