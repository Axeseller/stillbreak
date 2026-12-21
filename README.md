# StillBreak store prototype

Static, single-file prototype (index.html). No build step, no APIs.

Pages (hash routes): `#home` landing, `#catalog` catalogue, `#sh2` / `#sh2-o` / `#laser` product + buy.
Language toggle ES/EN (remembered in localStorage). Prices, weight, warranty, shipping and the laser cartridge specs are placeholders ("Por definir").
Product art is SVG illustration until real photos arrive. The Buy button opens a placeholder dialog where Mercado Pago / Stripe checkout will connect.

Deploy on Vercel: put this folder in a repo (or run `npx vercel` inside it); Vercel serves index.html as-is.
