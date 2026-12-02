# [mickschroeder.com](https://www.mickschroeder.com)

Site for mick schroeder (always lowercase), an indie software company (legally Mick Schroeder, LLC), making apps for healthcare, research and fun.

Static Astro 7 site with Tailwind CSS 4 and shadcn/ui (base-luma), rendered at build time with no client-side React. Typography is Helvetica, with Inter Tight as the web font fallback.

## Development

Requires Node.js 24 (`.nvmrc`) and pnpm (`corepack enable`):

```sh
nvm install
nvm use
pnpm install
pnpm dev
```

Open `http://localhost:4321`. To build and preview production output:

```sh
pnpm build
pnpm preview
```

Use `pnpm astro dev stop` or `pnpm astro preview stop` to stop a background server.

## Content and components

- Site identity and contact information: `src/config/site.ts`.
- Interface strings: `src/locales/en/common.json`. Products and social links: `src/data/{projects,socials}/en.json`; each is listed under its `group` heading with its `tagline`, and those without a `homepage` come last in their group, marked archived. Project images are in `src/assets/projects/`.
- Privacy policy and terms (shared by all Mick Schroeder sites): `src/data/legal/*.md`. Change the `updated` date in the frontmatter when you change the text.
- Styles: `src/styles/global.css`. Add shadcn components with `pnpm dlx shadcn@latest add`.

The site is English only for now. Irish drafts are kept in `src/locales/ga/` and `src/data/*/ga.json`; to publish them, see the note in `src/i18n/config.ts`. Old `/en/` and `/ga/` links redirect to the English pages (`public/_redirects`).

The site is dark only, black with emerald accents, styled after movies.mickschroeder.com: large display headings, full-width layout, no client-side scripts.

## Optional analytics

Set `GA4_MEASUREMENT_ID` to a GA4 measurement ID, such as `G-XXXXXXXXXX`, as a GitHub Actions variable or in a local `.env` file. This enables Google Analytics through Partytown. When unset, no analytics scripts or Partytown runtime are emitted.

## Verification

```sh
pnpm verify
```

This runs formatting, lint and type checks, and a production build.

Individual commands:

```sh
pnpm check
pnpm format:check
pnpm build
pnpm audit:prod
```

`pnpm format` applies formatting.

GitHub Actions runs the same verification on pull requests and pushes to `main`.

With analytics disabled, no JavaScript files or Partytown runtime are emitted, apart from the 404 page's back button.

### Dependency notes

TypeScript is pinned to version 6 because the stable Astro checker does not support TypeScript 7.

## Deployment

The site is static files on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/)
(free plan), set up in [`wrangler.jsonc`](wrangler.jsonc) and deployed by the `publish`
workflow with `wrangler deploy` on every push to `main`. Response headers are in
[`public/_headers`](public/_headers). `mickschroeder.com` has a placeholder DNS record
and a Cloudflare redirect rule that sends it to `www`, keeping the path and query.
Cloudflare keeps earlier versions; roll back with `pnpm exec wrangler rollback`.

GitHub needs the `CLOUDFLARE_API_TOKEN` (from the **Edit Cloudflare Workers** template)
and `CLOUDFLARE_ACCOUNT_ID` secrets, and optionally the `GA4_MEASUREMENT_ID` variable.
To try the built site locally on Cloudflare's runtime: `pnpm build && pnpm exec wrangler dev`.

The `verify` workflow runs the checks on pull requests and pushes to `main`.

## License

- Code: [MIT](LICENSE).
- Content: [CC BY-NC 4.0](CONTENT_LICENSE.md).
- Component styles: [third-party notices](THIRD_PARTY_NOTICES.md).

Logos, trademarks, and certain media assets may be excluded and remain All Rights Reserved unless explicitly licensed.
