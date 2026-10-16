# odoo-HabitusPlus

Monorepo für zwei Nuxt-4-Webseiten, Odoo (SaaS 19.4+e) ist Backend und Datenbank.

| Seite | Ordner | Domain | Ziel |
|---|---|---|---|
| A | `apps/habitusplus` | www.habitusplus.ch | green.ch |
| B | `apps/schlossberg` | www.restaurantschlossberg.ch | green.ch |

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
  odooSearchRead(event, 'res.partner', [['is_company', '=', true]], ['name'], { limit: 10 }),
)
```

In der Seite: `const { data } = await useFetch('/api/partner')`.

Der API-Key wird in Odoo im eigenen Benutzerprofil unter Konto-Sicherheit erzeugt. Nimm dafür am besten einen eigenen Benutzer mit minimalen Rechten.

## Deployment (GitHub Actions)

Bei jedem Push auf `main` und nachts um 04:00 UTC baut `.github/workflows/deploy.yml` beide Seiten und lädt sie per rsync über SSH hoch. Dazu unter GitHub → Settings → Secrets and variables → Actions diese Secrets anlegen:

| Secret | Inhalt |
|---|---|
| `ODOO_URL`, `ODOO_DB`, `ODOO_API_KEY` | Odoo-Zugang |
| `GREEN_HOST` | SSH-Host von green.ch |
| `GREEN_PORT` | SSH-Port (leer lassen = 22) |
| `GREEN_USER` | SSH-Benutzer |
| `GREEN_SSH_KEY` | privater SSH-Schlüssel (nur für das Deployment erzeugen) |
| `GREEN_PATH_HABITUSPLUS` | Zielordner der Seite A auf dem Server |
| `GREEN_PATH_SCHLOSSBERG` | Zielordner der Seite B auf dem Server |

Der öffentliche Teil des Schlüssels kommt bei green.ch in die erlaubten SSH-Schlüssel.

## Vor dem ersten Deploy

- Der Upload überschreibt `index.html` und gleichnamige Dateien im Zielordner. Sichere den bestehenden Inhalt von Seite A vorher.
- Es wird nichts gelöscht (kein `--delete`). Alte Build-Dateien in `_nuxt/` bleiben liegen und können gelegentlich von Hand entfernt werden.
- Seite B funktioniert erst, wenn die Domain restaurantschlossberg.ch bei green.ch als Domain im Paket angelegt ist und das DNS dorthin zeigt.
