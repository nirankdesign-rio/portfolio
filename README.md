# Niran — Portfolio

Personal portfolio for **niran.work**.

Repository: https://github.com/nirankdesign-rio/portfolio

## Development

Node.js 24 is used by the deployment workflow. No npm dependencies are required.

- `npm run dev`: build and serve at http://127.0.0.1:8897/
- `npm run check`: validate JavaScript syntax
- `npm run build`: generate the static `dist/` output

## Publishing

Source, assets and the GitHub Actions workflow are committed. Pages is currently blocked because the repository is private on the current GitHub plan. Deployment and GoDaddy DNS configuration remain pending.

In Settings → Pages, select **GitHub Actions** and set the custom domain to **niran.work**. The workflow runs on pushes to `main` and can be run manually.

GoDaddy apex A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. The `www` CNAME must point to `nirankdesign-rio.github.io`. Preserve unrelated email and verification records. Enable HTTPS after the domain certificate is issued.

## Editing

`src/content.json` contains project and profile content. Shared templates are in `scripts/build.mjs`; the Wildflower story is in `scripts/wildflower-page.mjs`. Styling and interactions are in `src/`.

The site includes Wildflower, Kunstruct and Spatial. The supplied signature SVG is used in the header and footer. The Hello intro runs once per tab session on the homepage only.

Original portfolio artwork is provided by Niran K. Keep accompanying font license notices with the assets.
