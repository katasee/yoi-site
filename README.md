# YOi landing — https://getyoi.app

Static site (HTML + CSS + JS, no build step).

- `/` picks `/en/` or `/uk/` by browser language
- `/privacy/`, `/support/` — required by the App Store
- `uk/index.html` — self-contained landing (styles, script and drawn app screens inside)
- `story/`, `style.css`, `reveal.js` — used by `/en/`

## Deploy

Cloudflare Worker `getyoi` (static assets, see `wrangler.jsonc`) is connected to this repo:
every push to `main` deploys to getyoi.app (Workers Builds, deploy command `npx wrangler deploy`).
Files listed in `.assetsignore` are not published.
