# Synchronisatieserver van Voorraad

Een kleine Cloudflare Worker die je toestellen gelijk houdt. Hij werkt op het gratis abonnement van Cloudflare.

De app versleutelt alles op je toestel. De server bewaart enkel dat versleutelde pakket en kan het niet lezen. Je code komt nooit op de server.

## Plaatsen

De server staat op Cloudflare als Worker `voorraad`. Cloudflare bouwt hem vanzelf uit deze repository, met `wrangler.toml` in de hoofdmap. De website zelf staat enkel op GitHub Pages.

## Goed om te weten

- Verwijder je de Worker, dan verdwijnt ook wat op de server staat. Wat op je toestellen staat, blijft.
- Laat de namen in `wrangler.toml` staan zoals ze zijn. Daarmee vindt Cloudflare de bewaarde gegevens terug.
