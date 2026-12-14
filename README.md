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

Forhåndsvisningen kan kobles til et eget domene via **Settings → Pages → Custom domain** før DNS endres hos domeneforhandleren. Workflowen leser Pages-adressen og bygger til dokumentroten når adressen ikke har en prosjektsti. Send-knappene og søkemotorindeksering forblir deaktivert i Pages-bygget. Når DNS peker riktig, verifiser HTTPS og begge språkene. [GitHub Pages om eget domene](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Eget domene

Bygg med `SITE_AT_ROOT=1` og sett `SITE_URL` til den endelige HTTPS-adressen, for eksempel `https://jkkfoodin.example/`. `SITE_URL` brukes til sidens kanoniske adresse, skjemaadressen hos FormSubmit og returen til bekreftelsessiden. Last innholdet i `out/` opp til dokumentroten på webhotellet.

Sett `ORDER_FORM_ID` og `BUSINESS_FORM_ID` for skjemaene som skal aktiveres. FormSubmit må verifiseres på det endelige domenet. For lokal testing av GitHub-oppsettet brukes den fullstendige forhåndsvisningsadressen som `NEXT_PUBLIC_FORMSUBMIT_FORM_URL` i `.env.local`. GitHub Pages-bygget viser skissen med deaktiverte sendeknapper og `noindex`.

### Oppdatere Domeneshop

Kjør fra prosjektroten i PowerShell når endringene er klare til publisering:

```powershell
pwsh -NoProfile -File .\scripts\deploy-domeneshop.ps1
```

Legg filoverføringsinnstillingene fra Domeneshop i den ignorerte filen `private/domeneshop-deploy.psd1`. Feltene er `HostName`, `Port`, `UserName` og `RemoteDirectory` (`public_html/default`). Skriv passordet direkte i SFTP-prompten. Ved første tilkobling fra en ny maskin må serverens nøkkel være verifisert og lagret i OpenSSH.

Skriptet kjører lint og bygger for `https://jkkfoodin.no/` i `private/domeneshop-out/`. Det oppretter nødvendige undermapper på webhotellet, laster opp filene og sammenligner kontrollsummene. Eldre filer på webhotellet beholdes. Bruk `-PrepareOnly` for å kjøre de lokale kontrollene uten opplasting. Publiseringen krever ingen commit, push eller DNS-endring.

## Lokalt kundeunderlag

`private/` er ignorert av Git og brukes til vedlegg, rå e-post, interne notater og kravspesifikasjonen `private/KRAVSPESIFIKASJON.md`. `AVTALEUTKAST_NETTSIDE_OG_DRIFT.md` er et lokalt, ignorert utkast. Webversjonene av logoen og posebildene ligger i `app/assets/`.
