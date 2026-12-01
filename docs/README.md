# Client architecture

The React application is under `client/src`. Vite serves `client/index.html` and bundles the application into `dist/`. Application routes compose feature screens. Each feature owns its data access and presentation, while shared code handles HTTP, validation errors, theme, and localization.

```mermaid
flowchart LR
  A[Browser route] --> B[Screen and controller]
  B --> C[TanStack Query]
  C --> D[Feature repository]
  D --> E[HTTP client]
  E --> F[Sova API]
  F --> G[Zod response schema]
  G --> B
```

| Where | Responsibility |
| --- | --- |
| [app](../client/src/app/) | Router, application shell, error boundary, providers, and navigation. |
| [modules](../client/src/modules/) | Analysis setup, session progress, history, review feedback, diagnostics, and result presentation. |
| [shared](../client/src/shared/) | Common API client, configuration, schemas, styles, UI primitives, and browser utilities. |

## Request and error handling

Feature repositories pass the endpoint and response schema to `requestJson`. The client reads JSON, checks HTTP status, and validates successful responses before returning data. A failed API call can carry a backend error code. Malformed JSON and a successful response with an unexpected shape have distinct client errors, which helps locate a mismatched deployment. PDF downloads, event streams, and visual frames use their own readers.

TanStack Query defaults to one retry for queries and zero for mutations. Queries stay fresh for three seconds. A feature can set its own polling interval for live data. [HTTP client](../client/src/shared/api/http-client/http-client.ts) · [Query defaults](../client/src/shared/config/query-client/query-client.ts)

[Using the workspace](modules/README.md) · [Serving the client](infra/README.md) · [QA guide](qa/README.md)
