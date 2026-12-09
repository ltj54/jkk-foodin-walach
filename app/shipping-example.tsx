"use client";

import { useState } from "react";

const deliveryPlaces = ["0150 Oslo", "9008 Tromsø"];
const shipments = [
  { bags: 1, weight: 1.2, postenDimensions: "25 × 18 × 12", bringDimensions: "25 × 18 × 12", bringPricesInOre: [21536, 27758] },
  { bags: 2, weight: 2.2, postenDimensions: "28 × 22 × 12", bringDimensions: "28 × 22 × 15", bringPricesInOre: [22469, 28224] },
  { bags: 4, weight: 4.2, postenDimensions: "35 × 25 × 20", bringDimensions: "35 × 25 × 20", bringPricesInOre: [23752, 29390] },
];
const numberFormat = new Intl.NumberFormat("nb-NO");
const moneyFormat = new Intl.NumberFormat("nb-NO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function ShippingExample({ coffeeName, unitPrice }: Readonly<{ coffeeName: string; unitPrice: number }>) {
  const [shipmentIndex, setShipmentIndex] = useState(0);
  const [placeIndex, setPlaceIndex] = useState(0);
  const [useBring, setUseBring] = useState(false);
  const { bags, weight, postenDimensions, bringDimensions, bringPricesInOre } = shipments[shipmentIndex];
  const smallPackage = bags <= 2;
  const postenService = smallPackage ? "Norgespakke liten" : "Norgespakke stor";
  const postenPrice = smallPackage ? 76 : 140;
  const bringPriceInOre = bringPricesInOre[placeIndex];
  const shippingGross = useBring ? Math.round(bringPriceInOre * 1.25) / 100 : postenPrice;
  const shippingService = useBring ? "Bring – Pakke til hentested" : `Posten – ${postenService}`;
  const dimensions = useBring ? bringDimensions : postenDimensions;
  const subtotal = bags * unitPrice;
  const total = subtotal + shippingGross;

  return (
    <section className="shipping-example" aria-labelledby="frakt-eksempel-tittel">
      <h3 id="frakt-eksempel-tittel">Frakt og bestilling – eksempel</h3>
      <p>Prisene er fra 9. desember 2026. Pakkemålene er eksempler.</p>
      <div className="shipping-example-options">
        <label>
          <span>Antall poser</span>
          <select value={shipmentIndex} onChange={(event) => setShipmentIndex(event.currentTarget.selectedIndex)}>
            {shipments.map(({ bags }, index) => (
              <option key={bags} value={index}>{bags === 1 ? "1 pose" : `${bags} poser`}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Fraktmåte</span>
          <select value={useBring ? "bring" : "posten"} onChange={(event) => setUseBring(event.currentTarget.value === "bring")}>
            <option value="posten">Posten – Norgespakke</option>
            <option value="bring">Bring – Pakke til hentested</option>
          </select>
        </label>
        {useBring && (
          <label>
            <span>Postnummer</span>
            <select value={placeIndex} onChange={(event) => setPlaceIndex(event.currentTarget.selectedIndex)}>
              {deliveryPlaces.map((place, index) => <option key={place} value={index}>{place}</option>)}
            </select>
          </label>
        )}
      </div>
      <dl className="shipping-example-summary">
        <div><dt>{bags} × {coffeeName} (1 kg)</dt><dd>{numberFormat.format(subtotal)} kr</dd></div>
        <div><dt>Vekt med emballasje</dt><dd>{numberFormat.format(weight)} kg</dd></div>
        <div><dt>Antatte pakkemål</dt><dd>{dimensions} cm</dd></div>
        <div><dt>Frakttjeneste</dt><dd>{shippingService}</dd></div>
        {useBring && <div><dt>Bring-pris eks. mva.</dt><dd>{moneyFormat.format(bringPriceInOre / 100)} kr</dd></div>}
        <div><dt>Frakt i eksemplet inkl. mva.</dt><dd>{moneyFormat.format(shippingGross)} kr</dd></div>
        <div className="shipping-example-total"><dt>Eksempel på totalpris</dt><dd aria-live="polite">{moneyFormat.format(total)} kr</dd></div>
      </dl>
      {useBring ? (
        <p>Bring-prisen fra 3647 Hvittingfoss inkluderer drivstoff og bom. Eventuelt innleveringstillegg kommer i tillegg.</p>
      ) : (
        <p>Norgespakke liten tar pakker opptil 35 × 25 × 12 cm og 5 kg. Prisen øker til 78 kr fra 1. januar 2027.</p>
      )}
      <fieldset className="shipping-example-payment" disabled>
        <legend>Betaling – eksempel</legend>
        <button type="button" className="action">Betal med Vipps</button>
        <button type="button" className="action">Betal med kort</button>
      </fieldset>
      <details className="shipping-example-order">
        <summary>Vis eksempel på betalt ordre</summary>
        <dl className="shipping-example-summary">
          <div><dt>Status</dt><dd>Betalt · eksempel</dd></div>
          <div><dt>Vare</dt><dd>{bags} × {coffeeName}</dd></div>
          <div><dt>Frakttjeneste</dt><dd>{shippingService}</dd></div>
          {useBring && <div><dt>Postnummer</dt><dd>{deliveryPlaces[placeIndex]}</dd></div>}
          <div><dt>Ordrebeløp</dt><dd>{moneyFormat.format(total)} kr</dd></div>
        </dl>
        <p>I nettbutikken får JKK FoodIn også kundens kontaktopplysninger og leveringsadresse. De bestiller frakten manuelt. Kunden får ordrebekreftelse etter betaling og sporingsnummer ved utsending.</p>
      </details>
      <p>PostNord Pakkeautomat via Pakkepost koster fra 69 kr inkl. mva. Prisen varierer med strekningen.</p>
    </section>
  );
}
