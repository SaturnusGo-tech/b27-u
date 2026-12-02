# Sova UI

Sova is a QA workspace for reviewing requirements and designing test cases. In the browser, you can select a project or issue, choose the artifacts you need, preview the analysis pipeline, and follow a run. The companion backend collects source material, calls the model, and stores the results. [Backend repository](https://github.com/SaturnusGo-tech/b27-b)

## Run locally

Use Node.js 22.12 or later in the 22.x line and npm. Start the backend on port 3000 using its setup guide. From this repository root, run the following commands.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [the local workspace](http://localhost:5001). Start with the sample issue `SOVA-1` or `project:demo`. The Vite development server forwards `/api` requests to the backend. Set `VITE_API_PROXY_TARGET` in `.env.local` if the backend listens elsewhere. Restart Vite after changing the file.

## Explore a run

```mermaid
flowchart LR
  A[Select sources] --> B[Choose review or test cases]
  B --> C[Preview the pipeline]
  C --> D[Start a session]
  D --> E[Follow progress]
  E --> F[Read the result]
  H[Run history] --> F
```

The workspace accepts issues from the configured project catalog. Attach a documentation URL to the issue it supports, then select a review profile and output language. A pipeline preview shows the planned work. Once a session starts, progress and findings remain accessible by session ID.

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the versions recorded in the lockfile. |
| `npm run dev` | Start Vite on port 5001 and forward API requests. |
| `npm run dev:client` | Start the same development server. |
| `npm run check` | Run TypeScript without emitting files. |
| `npm run build` | Bundle the production site in `dist/`. |
| `npm run preview` | Serve the latest build locally on port 5001. Run the build first. |

For production, serve `dist/` behind a web server that forwards `/api/` to the backend and supports streaming. The server must return `index.html` for application routes such as `/history`. Keep model keys and workspace credentials on the server. [Deployment and verification](docs/infra/README.md)

[Client architecture](docs/README.md) · [Screens and session flow](docs/modules/README.md) · [Manual QA](docs/qa/README.md)

## Contact

For questions about SOVA, integrations, or consulting, contact Mercury Rucks at [mercury@saturnusgo.com](mailto:mercury@saturnusgo.com).

## License

Copyright (c) 2026 Mercury Rucks. Licensed under the [MIT License](LICENSE).
