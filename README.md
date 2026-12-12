# JKK FoodIn – nettsideskisse

Statisk forhåndsvisning for den norske importøren JKK FoodIn. Produktkortene viser priser fra Vipps. Lenken og QR-koden åpner den eksisterende menyen til JKK FoodIn Coffee, der kunden velger varer og betaler.

## Lokalt

Krever Node 24 og npm. Kjør `npm ci` og `npm run dev` fra prosjektroten. IntelliJ: åpne denne mappen og velg **Start JKK FoodIn**. Åpne <http://127.0.0.1:3117/>. `npm run lint` kontrollerer kode; `npm run build` lager en statisk eksport i `out/`. `app/` inneholder nettsiden, `.run/` inneholder IntelliJ-konfigurasjonen.

## Første GitHub Pages-publisering

- Repository: <https://github.com/ltj54/jkk-foodin-walach>
- Forhåndsvisning: <https://ltj54.github.io/jkk-foodin-walach/>
- Aktiver Pages med GitHub Actions som kilde før første bevisste push til `main`. Workflowen bygger og publiserer `out/`. Lokal oppstart og bygg gjør ingen commit eller push. Senere endringer publiseres bare etter uttrykkelig bestilling fra Lars.
- Oppsettet velger ikke butikkplattform, betalingsleverandør eller endelig domene.

## FormSubmit

GitHub Pages viser forhåndsvisningen med deaktiverte sendeknapper. For lokal testing eller et driftsbygg angis `ORDER_FORM_ID` og `BUSINESS_FORM_ID` med verifiserte FormSubmit-ID-er. Oppgi også `NEXT_PUBLIC_FORMSUBMIT_FORM_URL` med den fullstendige forsiden, inkludert eventuell prosjektsti. Den brukes som skjemaadresse hos FormSubmit og som grunnlag for returen til bekreftelsessiden. Bruk `.env.local` for lokale verdier og miljøvariabler ved bygg på driftshosten.

## Lokalt kundeunderlag

`private/` er ignorert av Git og brukes til vedlegg, rå e-post, interne notater og kravspesifikasjonen `private/KRAVSPESIFIKASJON.md`. `AVTALEUTKAST_NETTSIDE_OG_DRIFT.md` er et lokalt, ignorert utkast. Webversjonene av logoen, posebildene og Vipps-QR-koden som brukes i forhåndsvisningen, ligger i `app/assets/`.
