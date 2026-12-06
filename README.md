# Niran — Portfolio

Live portfolio: https://niran.work/

## Development

Requires Node.js 24. No npm dependencies are needed.

- `npm run dev`: build and serve at http://127.0.0.1:8897/
- `npm run check`: validate JavaScript syntax
- `npm run build`: generate the static `dist/` output

## Publishing

Hosted on GitHub Pages from this public repository. Pushes to `main` run `.github/workflows/pages.yml` to check, build and deploy the site. Custom domain: `niran.work`. HTTPS is enforced.

GoDaddy apex A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. The `www` CNAME points to `nirankdesign-rio.github.io`. Preserve unrelated email and verification records.

## Editing

`src/content.json` contains project and profile content. Shared templates are in `scripts/build.mjs`; the Wildflower story is in `scripts/wildflower-page.mjs`. Styling and interactions are in `src/`.

The site includes Wildflower, Kunstruct and Spatial. The supplied signature SVG is used in the header and footer. The Hello intro runs once per tab session on the homepage only.

Original portfolio artwork is provided by Niran K. Keep accompanying font license notices with the assets.
