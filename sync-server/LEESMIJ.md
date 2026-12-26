# Synchronisatieserver van Voorraad

Een kleine Cloudflare Worker die je toestellen gelijk houdt. Hij werkt op het gratis abonnement van Cloudflare.

De app versleutelt alles op je toestel. De server bewaart enkel dat versleutelde pakket en kan het niet lezen. Je code komt nooit op de server.

## Plaatsen

Open [deze knop van Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/Glorfunk850/Voorraad/tree/main/sync-server), meld je aan en laat de naam `voorraad-sync` staan. Cloudflare maakt daarvoor in je GitHub-account een eigen kopie van deze map.

## Goed om te weten

- Verwijder je de Worker, dan verdwijnt ook wat op de server staat. Wat op je toestellen staat, blijft.
- Laat de namen in `wrangler.toml` staan zoals ze zijn. Daarmee vindt Cloudflare de bewaarde gegevens terug.
