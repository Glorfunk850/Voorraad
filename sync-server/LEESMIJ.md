# Synchronisatieserver

De server die je toestellen gelijk houdt en receptpagina's ophaalt. Het is een Cloudflare Worker met de naam `voorraad-sync`, op je eigen gratis Cloudflare-account.

- De server draait bij Cloudflare, niet op GitHub. De bestanden hier zijn nodig om hem later bij te werken of opnieuw te plaatsen.
- Je gegevens staan versleuteld bij Cloudflare. De koppelcode komt nooit op de server.

## Bijwerken

Dit is alleen nodig als de servercode verandert.

1. Zet in GitHub bij **Settings**, **Secrets and variables**, **Actions** twee geheimen: `CLOUDFLARE_API_TOKEN` (een token op basis van de sjabloon "Edit Cloudflare Workers") en `CLOUDFLARE_ACCOUNT_ID`.
2. Open **Actions**, kies **Synchronisatieserver plaatsen** en tik op **Run workflow**.

## Gegevens behouden

- Verwijder de Worker `voorraad-sync` niet in Cloudflare. Daarmee verdwijnen ook de bewaarde gegevens.
- Gebruik altijd hetzelfde Cloudflare-account. Op een ander account ontstaat een nieuwe, lege server met een ander adres.
- Laat de namen in `wrangler.toml` staan zoals ze zijn.
