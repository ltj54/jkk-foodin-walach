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

## SFTP-opplasting til Domeneshop

SFTP-opplastingen publiserer driftsversjonen av [jkkfoodin.no](https://jkkfoodin.no/). Kjør den når endringene er klare. GitHub Pages har sitt eget oppsett for forhåndsvisningen.

### Engangsoppsett på en ny maskin

1. Installer Node.js 24 med npm, PowerShell 7 (`pwsh`) og Windows OpenSSH-klienten (`sftp.exe`). Kjør `npm ci` fra prosjektroten.
2. Opprett to skjemaer i Formspree med en bekreftet mottakeradresse, ett for private bestillinger og ett for bedriftsforespørsler. Legg inn de to ID-ene fra skjemaadressene (`https://formspree.io/f/SKJEMA_ID`) i `.env.local` i prosjektroten. Sett eventuelt domenebegrensningen til `jkkfoodin.no` for begge skjemaene før publisering. [Formsprees oppsettguide](https://help.formspree.io/articles/building-your-form/building-an-html-form/)

   ```dotenv
   FORMSPREE_ORDER_FORM_ID=DIN_BESTILLINGS_ID
   FORMSPREE_BUSINESS_FORM_ID=DIN_BEDRIFTS_ID
   ```

3. Opprett `private/domeneshop-deploy.psd1` med tilkoblingsdetaljene fra Domeneshop. Bytt ut `DITT_FTP_BRUKERNAVN` med brukernavnet for filoverføring. [Domeneshops guide til tilkoblingsdetaljer](https://help.domeneshop.no/nb/articles/810426-hvordan-endre-ftp-passordet-for-webhosting)

   ```powershell
   @{
       HostName        = 'sftp1.no1.essentialhosting.net'
       Port            = 22
       UserName        = 'DITT_FTP_BRUKERNAVN'
       RemoteDirectory = 'public_html/default'
   }
   ```

4. Ved første tilkobling på en ny maskin, åpne en vanlig SFTP-økt med `sftp -P 22 DITT_FTP_BRUKERNAVN@sftp1.no1.essentialhosting.net`. Bekreft servernøkkelen etter at du har kontrollert fingeravtrykket mot Domeneshops opplysninger. Du kan avslutte med `exit` ved `sftp>`.

Begge konfigurasjonsfilene er ignorert av Git. Skriv filoverføringspassordet direkte i SFTP-prompten når du blir bedt om det. Tegnene vises ikke mens du skriver.

### Ved hver oppdatering

1. Lagre endringene. Kjør commit og push hvis du også vil lagre endringene på GitHub. Domeneshop-skriptet bygger fra filene du har lokalt, inkludert endringer som ligger utenfor en commit.
2. Kjør kommandoen fra prosjektroten. Bruk `-PrepareOnly` på slutten hvis du bare vil kontrollere driftsbygget lokalt først.

   ```powershell
   pwsh -NoProfile -File .\scripts\deploy-domeneshop.ps1
   ```

3. Vent mens skriptet kjører lint og bygger for `https://jkkfoodin.no/` i `private/domeneshop-out/`. Skriv SFTP-passordet og trykk Enter når du får prompten. Skriptet oppretter undermappene i `public_html/default` og laster opp filene. Det henter deretter kopier fra serveren og sammenligner kontrollsummene. Opplastingen er bekreftet når meldingen **Alle … filer er lastet opp og verifisert** vises.
4. Åpne [den norske forsiden](https://jkkfoodin.no/) og [den engelske forsiden](https://jkkfoodin.no/en/). Sjekk at endringen vises og at bildene og språkbyttet fungerer. Ved endringer i skjemaene, avtal en merket testinnsending og kontroller bekreftelsessiden og mottaket hos JKK.

### Hvis noe stopper

- **Lint eller bygg feiler.** Rett feilen som står i terminalen og kjør med `-PrepareOnly` først.
- **Formspree-kontrollen feiler.** Sjekk at begge ID-ene er ulike og satt i `.env.local`. Kontroller mottakeradressen og eventuell domenebegrensning i Formspree før opplasting.
- **SFTP avviser innloggingen.** Sjekk serveradresse og bruker i `private/domeneshop-deploy.psd1`. Bruk passordet for filoverføring hos Domeneshop.
- **Overføringen avbrytes.** Kjør skriptet på nytt. Det oppretter manglende mapper og laster opp filene på nytt. Eldre filer som ikke lenger inngår i bygget, beholdes på serveren.

Den vanlige SFTP-publiseringen krever ingen DNS-endring. For en lokal test kan du bruke egne Formspree-testskjemaer med `SITE_AT_ROOT=1` og `SITE_URL=http://127.0.0.1:3117/`. Tilbakestill test-ID-ene før du lager driftsbygget.

## Lokalt kundeunderlag

`private/` er ignorert av Git og brukes til vedlegg, rå e-post, interne notater og kravspesifikasjonen `private/KRAVSPESIFIKASJON.md`. `AVTALEUTKAST_NETTSIDE_OG_DRIFT.md` er et lokalt, ignorert utkast. Webversjonene av logoen og posebildene ligger i `app/assets/`.
