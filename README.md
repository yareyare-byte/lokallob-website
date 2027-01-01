# LokalLob — Vorschaltseite

Vorschaltseite für [lokallob.de](https://lokallob.de). LokalLob richtet sich an lokale Betriebe mit Google-Unternehmensprofil, etwa Restaurants, Friseure, Werkstätten und Studios. Die Seite zeigt Logo, Kurzbeschreibung, „Bald verfügbar“ und den Kontakt `mailto:kontakt@lokallob.de`, dazu Impressum und Datenschutz.

## Lokal starten

```bash
npm ci
npm run dev
```

Produktionsbuild:

```bash
npm ci
npm run build
```

Der Build schreibt den statischen Export nach `out/`. Darin liegen `CNAME` mit `lokallob.de` und `.nojekyll`. Der Export ist für die Root-Domain gedacht, ohne `basePath`.

## Deploy via GitHub Pages

Bei Push auf `main` oder manuell über `workflow_dispatch` baut `.github/workflows/pages.yml` den Export mit `npm ci && npm run build` und veröffentlicht `out/` über GitHub Pages. Die Custom Domain ist `lokallob.de`.
