# Chic Frisørteam – nettside

Norsk, statisk nettside for Chic Frisørteam AS på Nesttun. Ingen byggesteg og ingen avhengigheter.

## Filer

| Sti | Innhold |
| --- | --- |
| `docs/index.html` | All tekst, priser og åpningstider |
| `docs/style.css` | Utseende |
| `docs/main.js` | Markerer dagens åpningstid og animasjoner |
| `docs/assets/` | Logo, bilde og ikon |
| `wrangler.jsonc` | Oppsett for Cloudflare |

## Se siden lokalt

```
python -m http.server 8000 --directory docs
```

## Utkast på GitHub Pages

Settings → Pages → *Deploy from a branch* → grenen `feat/nettside`, mappen `/docs`.
Hver push til grenen oppdaterer utkastet.

## Publisere på Cloudflare

Fra egen maskin:

```
npx wrangler login
npx wrangler deploy
```

Eller koble repoet i Cloudflare-dashbordet (Workers & Pages → Create → Import a repository).
La byggekommandoen stå tom og bruk `npx wrangler deploy` som deploy-kommando.
Velg riktig gren (`feat/nettside`, eller `main` etter at den er slått sammen).

## Sjekkliste før lansering

- [ ] Bekreft telefonnummer (andre kilder oppgir 55 13 42 17)
- [ ] Bekreft priser og hygienetillegg
- [ ] Bekreft åpningstider
- [ ] Få samtykke fra de ansatte til å bruke bildet, og bytt gjerne til originalfilen
- [ ] Fjern utkast-banneret i `docs/index.html`
- [ ] Fjern `<meta name="robots" content="noindex, nofollow">`
- [ ] Hvis domenet `chicfrisorteam.no` flyttes til den nye siden: bookingsiden
      `https://chicfrisorteam.no/behandlinger` må fortsatt virke, eller lenkene må oppdateres
