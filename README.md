# [mickschroeder.com](https://www.mickschroeder.com)

Site for mick schroeder, an indie software company making apps for healthcare, research and fun.

## Stack

- Astro
- shadcn/ui

## Development

Requires Node.js and pnpm:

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

## Deployment

The site is static files on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/), set up in [`wrangler.jsonc`](wrangler.jsonc) and deployed by the `publish`
workflow with `wrangler deploy` on every push to `main`.

GitHub needs the `CLOUDFLARE_API_TOKEN` (from the **Edit Cloudflare Workers** template)
and `CLOUDFLARE_ACCOUNT_ID` secrets.
To try the built site locally on Cloudflare's runtime: `pnpm build && pnpm exec wrangler dev`.

The `verify` workflow runs the checks on pull requests and pushes to `main`.

## License

- Code: [MIT](LICENSE).
- Content: [CC BY-NC 4.0](CONTENT_LICENSE.md).
- Component styles: [third-party notices](THIRD_PARTY_NOTICES.md).

Logos, trademarks, and certain media assets may be excluded and remain All Rights Reserved unless explicitly licensed.
