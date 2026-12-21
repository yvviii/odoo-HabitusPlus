# odoo-HabitusPlus

Monorepo für zwei Nuxt-4-Webseiten, Odoo (SaaS 19.4+e) ist Backend und Datenbank.

| Seite | Ordner             | Domain                       | Ziel           |
| ----- | ------------------ | ---------------------------- | -------------- |
| A     | `apps/habitusplus` | www.habitusplus.ch           | green.ch       |
| B     | `apps/schlossberg` | www.restaurantschlossberg.ch | Odoo (aktuell) |

Gemeinsamer Code (Odoo-Client, Komponenten) liegt in `layers/base`.

## Lokal arbeiten

```bash
pnpm install
cp .env.example apps/habitusplus/.env     # Werte eintragen
cp .env.example apps/schlossberg/.env
pnpm dev:habitusplus     # oder pnpm dev:schlossberg
```

Statischer Build einer Seite: `pnpm generate:habitusplus`, Ergebnis in `apps/habitusplus/.output/public`.

## Wie Odoo angebunden ist

Die Seiten werden **statisch generiert** (`nuxt generate`). Die Daten holt Nuxt beim Build über die Odoo-JSON-2-API (`layers/base/server/utils/odoo.ts`). Der API-Key bleibt serverseitig bzw. in GitHub Secrets und landet nie im Browser. Neue Inhalte in Odoo erscheinen nach dem nächsten Build (nächtlich automatisch oder per «Run workflow» in GitHub Actions).

Beispiel in einer Server-Route (z. B. `apps/habitusplus/server/api/partner.get.ts`):

```ts
export default defineEventHandler((event) =>
  odooSearchRead(event, "res.partner", [["is_company", "=", true]], ["name"], {
    limit: 10,
  }),
);
```

In der Seite: `const { data } = await useFetch('/api/partner')`.

Der API-Key wird in Odoo im eigenen Benutzerprofil unter Konto-Sicherheit erzeugt. Nimm dafür am besten einen eigenen Benutzer mit minimalen Rechten.

## Deployment (GitHub Actions)

Bei jedem Push auf `main` und nachts um 04:00 UTC baut `.github/workflows/deploy.yml` die Habitusplus-Seite und lädt sie per SFTP über SSH nach green.ch hoch. Schlossberg bleibt im Repository, wird aber aktuell weiterhin über Odoo gehostet und daher nicht nach green.ch deployt. Dazu unter GitHub → Settings → Secrets and variables → Actions diese Secrets anlegen:

| Secret                                | Inhalt                                |
| ------------------------------------- | ------------------------------------- |
| `ODOO_URL`, `ODOO_DB`, `ODOO_API_KEY` | Odoo-Zugang                           |
| `GREEN_HOST`                          | SSH-Host von green.ch                 |
| `GREEN_PORT`                          | SSH-Port (leer lassen = 22)           |
| `GREEN_USER`                          | primärer FTP-Benutzer für SSH/SFTP    |
| `GREEN_PASSWORD`                      | Passwort des primären FTP-Benutzers   |
| `GREEN_PATH_HABITUSPLUS`              | Zielordner der Seite A auf dem Server |

SSH/SFTP ist bei Linux-Webhosting ab S 3.0 verfügbar. Die SSH-Verbindungsdaten findest du unter Hosting → FTP → FTP-Zugänge → Aktionen → Verbindungsdaten. Green nennt dafür Port 22, den primären FTP-Benutzer und dessen Passwort. Der FTP-Port 21 ist nicht der SSH/SFTP-Port.

## Vor dem ersten Deploy

- Der Upload überschreibt `index.html` und gleichnamige Dateien im Zielordner. Sichere den bestehenden Inhalt von Seite A vorher.
- Es wird nichts gelöscht (kein `--delete`). Alte Build-Dateien in `_nuxt/` bleiben liegen und können gelegentlich von Hand entfernt werden.
- Für einen späteren Umzug von Schlossberg zu einer außerhalb von Odoo gehosteten statischen Seite braucht es ein eigenes Hosting-Ziel und eine separate Deployment-Konfiguration.

## Seite A (habitusplus.ch): Stand des Nachbaus

Gebaut sind Startseite, «Über mich» (`/about`) und «Kontakt» (`/contactus`) im Design der Odoo-Einstellungen (Palette #B99253, #495867, #F5F3F0, #FFFFFF, #2E2414; Grössen von Text und Überschriften wie in Odoo). Alles steht zentral oben in `apps/habitusplus/app/assets/css/main.css`.

**Bilder:** liegen in `apps/habitusplus/app/assets/images/` (Emblems als SVG, Logo-Schriftzug `HABITUSplus_2x.png`, `Handshake.jpg`, `planung.webp`). Neue Bilder dort ablegen und mit `<AssetImage name="datei.png" />` einbinden.

**Schrift:** Prelo-Medium (`app/assets/fonts/Prelo-Medium.woff2`), wie in Odoo.

**Hero-Video:** `public/video/hero.mp4` (aus HABITUSplus002.mp4, ohne Ton, schwarze Schrift auf Weiss) mit Standbild `hero-poster.jpg`. Per CSS (`mix-blend-mode: multiply`) wirkt der weisse Hintergrund transparent.

**Noch offen:**

- Kontaktformular: die Oberfläche steht, der Versand noch nicht. Dafür braucht es ein kleines PHP-Skript auf green.ch oder eine Anbindung an Odoo. Danach die Adresse in `nuxt.config.ts` bei `contactEndpoint` eintragen.
- Suche und Sprachauswahl (English, Français) im Menü fehlen noch.
- Die Texte wurden aus einer Zusammenfassung der Live-Seite übernommen und können im Wortlaut abweichen. Bitte gegenlesen.

## Umzug von habitusplus.ch nach green.ch (später)

Die Domain läuft heute über Odoo. Beim Umzug werden die DNS-Einträge bei green.ch umgestellt (der CNAME auf Odoo wird durch die Einträge für das Webhosting ersetzt) und die Domain wird in Odoo unter Domain-Namen entfernt. Bis dahin nichts deployen.
