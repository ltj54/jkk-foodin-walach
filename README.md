# JKK FoodIn – nettsideskisse

Statisk nettsted for JKK FoodIn med kaffeutvalg, handlekurv og skjemaer for bestillinger og bedriftsforespørsler. JKK bekrefter totalprisen og sender betalingslenken fra Vipps manuelt.

## Lokalt

Krever Node 24 og npm. Kjør `npm ci` og `npm run dev` fra prosjektroten. IntelliJ: åpne denne mappen og velg **Start JKK FoodIn**. Åpne <http://127.0.0.1:3117/>. `npm run lint` kontrollerer kode; `npm run build` lager en statisk eksport i `out/`. `app/` inneholder nettsiden, `.run/` inneholder IntelliJ-konfigurasjonen.

Norsk ligger på forsiden og engelsk på `/en/`, under samme prosjektsti på GitHub Pages. Språkvalget deler handlekurven mellom sidene. Engelsk skjema sender kunden videre til den engelske bekreftelsessiden, og e-posten til JKK får feltet `Språk: English`.

## Første GitHub Pages-publisering

- Repository: <https://github.com/ltj54/jkk-foodin-walach>
- Forhåndsvisning: <https://ltj54.github.io/jkk-foodin-walach/>
- Aktiver Pages med GitHub Actions som kilde før første bevisste push til `main`. Workflowen bygger og publiserer `out/`. Lokal oppstart og bygg gjør ingen commit eller push. Senere endringer publiseres bare etter uttrykkelig bestilling fra Lars.
- Oppsettet velger ikke butikkplattform, betalingsleverandør eller endelig domene.

## Eget domene

Bygg med `SITE_AT_ROOT=1` og sett `SITE_URL` til den endelige HTTPS-adressen, for eksempel `https://jkkfoodin.example/`. `SITE_URL` brukes til sidens kanoniske adresse, skjemaadressen hos FormSubmit og returen til bekreftelsessiden. Last innholdet i `out/` opp til dokumentroten på webhotellet.

Sett `ORDER_FORM_ID` og `BUSINESS_FORM_ID` for skjemaene som skal aktiveres. FormSubmit må verifiseres på det endelige domenet. For lokal testing av GitHub-oppsettet brukes den fullstendige forhåndsvisningsadressen som `NEXT_PUBLIC_FORMSUBMIT_FORM_URL` i `.env.local`. GitHub Pages-bygget viser skissen med deaktiverte sendeknapper og `noindex`.

## Lokalt kundeunderlag

`private/` er ignorert av Git og brukes til vedlegg, rå e-post, interne notater og kravspesifikasjonen `private/KRAVSPESIFIKASJON.md`. `AVTALEUTKAST_NETTSIDE_OG_DRIFT.md` er et lokalt, ignorert utkast. Webversjonene av logoen og posebildene ligger i `app/assets/`.
