# Build and deployment

## Development

Install dependencies with `npm ci`, copy `.env.example` to `.env.local`, and run `npm run dev`. The app listens on port 5001. Start the backend separately and configure `VITE_API_PROXY_TARGET` to match its HTTP address. With the default local setup, the browser reaches the API through the UI origin. [Environment example](../../.env.example) · [Vite configuration](../../vite.config.ts)

## Build and check

```sh
npm run check
npm run build
npm run preview
```

Run the type check and build separately. Open the preview and load a deep link such as `/history`, then check that the browser receives JSON for `/api/auth/me`. If an API call receives HTML, check the host's routing order.

## Static hosting

1. Build the client and publish the contents of `dist/`.
2. Route `/api/` to the Sova backend before applying the SPA fallback. Forward server-sent events without buffering. Enable WebSocket upgrades for visual trace when it is in use.
3. Serve existing assets directly. Return `index.html` for other application paths so bookmarks and refreshes work.
4. Put the production workspace behind an authenticated reverse proxy. Have the proxy overwrite incoming identity headers, supply the workspace bearer token, and set `X-Sova-User` to the stable ID of the authenticated user. Treat all `VITE_` values as public browser configuration.
5. Open the site, refresh a deep link, check the workspace profile, and start a run against a known issue. Verify that history, event updates, and the result links work through the public origin.

[Manual checks](../qa/README.md)
