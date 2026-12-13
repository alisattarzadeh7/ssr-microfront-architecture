# SSR Microfrontend Architecture

An Astro and Fastify server-rendered shell that composes independently deployed micro-apps into one website. This public repository is a focused architecture example: it preserves route registration, upstream selection, HTML composition, shared chrome, parallel React and Vue integration, a small session boundary, and runtime infrastructure. It uses two neutral sample routes in place of product applications.

The central idea is **framework-independent composition**. A micro-app can be built with a modern React or Vue SSR framework such as **Next.js, Remix, Nuxt, Astro, or TanStack Start**. The shell does not import the micro-app's framework or source code. It requests server-rendered HTML over HTTP and places that HTML inside a common page layout. What matters is the HTTP and HTML contract described below.

> This is a public demonstration of shell architecture, not a production deployment or a complete authentication system. The sample upstreams and session cookie are intentionally simple.

## What the shell owns

The shell is the orchestration layer. It owns public URL routing, mapping a public path to an upstream micro-app, server-side request forwarding, HTML composition, shared navigation and page chrome, the cross-app session boundary, and platform concerns such as the Fastify runtime, metrics, and PWA registration. A micro-app owns its own product screens, data fetching, validation, business rules, and framework-specific hydration.

This separation keeps the host small. Adding another product should mostly require a route and upstream configuration, plus a shared layout choice. It should not require moving product workflows into the shell.

### Technology choices

| Concern | Technology used here | Role |
| --- | --- | --- |
| Server rendering and page composition | Astro 5 | File routes, SSR response generation, React and Vue integration |
| Production HTTP runtime | Fastify 5 with Astro's Node adapter | Static assets, trailing-slash redirect, SSR handoff, metrics |
| Shared interactive chrome | React 19 and Vue 3 | Parallel header examples hydrated by Astro |
| Framework state | Zustand and Pinia | Small client-side demo-session stores |
| Upstream HTTP | Axios | Server-side micro-app request forwarding |
| HTML parsing | `node-html-parser` | Split upstream head and body for composition |
| Progressive web app | `vite-plugin-pwa` and Workbox | Neutral service-worker and manifest example |
| Mobile wrapper | Capacitor | Retained Android scaffold |

These are implementation choices for the host. They do **not** constrain the framework used by an upstream micro-app.

## Architecture at a glance

```text
Browser request
    │
    ▼
Fastify (production) or Astro dev server
    │
    ▼
Astro route in src/pages/
    │
    ▼
MicroAppHandler ── asks for a full HTML document, extracts head and body
    │
    ▼
MicroAppGateway ── selects the longest matching decorated route prefix
    │
    ▼
MainController ── rewrites the public pathname for the chosen micro-app
    │
    ▼
MicroAppsRegistry ── resolves the configured upstream URL
    │
    ▼
MicroApp ── forwards the HTTP request, headers, cookies, and query
    │
    ▼
Upstream SSR HTML ── composed into a React or Vue shell layout
    │
    ▼
Browser response with shared chrome and micro-app content
```

The route decorator and gateway are independent of React and Vue. Astro provides the server rendering and composition boundary; React and Vue are used for small interactive shell components. Fastify serves the built application and static files in production mode.

### Why compose on the server?

The host can return shared navigation and upstream SSR content in one HTML response. Each micro-app remains independently deployed behind an HTTP boundary, while the shell owns the public URL and shared chrome. The tradeoff is that the shell and micro-apps must agree on URL rewriting, asset paths, cookies, HTML structure, and script behavior. Those contracts are explicit below; this example does not attempt to hide them behind a framework-specific component API.

### Two sample routes

| Public URL | Upstream setting | Path sent upstream | Shell composition |
| --- | --- | --- | --- |
| `/sample-one/*` | `SAMPLE_ONE_URL` (default `http://localhost:4101`) | `/sample-one/example?x=1` becomes `/example?x=1` | React header and layout through `MicroAppFullPage.astro` |
| `/sample-two/*` | `SAMPLE_TWO_URL` (default `http://localhost:4102`) | `/sample-two/example?x=1` becomes `/example?x=1` | Vue header and layout through `MicroAppPage.astro` |
| `/health-check` | None | None | Local 200 response; does not test upstream health |

The two routes use the same gateway and HTML handler. Their separate React and Vue layouts demonstrate that shell chrome can be implemented in either framework without changing the upstream request path. The gateway chooses the longest registered prefix when decorated routes overlap. Astro file routes constrain which public paths enter these sample controllers.

For example, `/sample-one/articles/intro?ref=demo` reaches the first Astro page, matches the `/sample-one` controller route, is rewritten to `/articles/intro?ref=demo`, and is sent to the configured `sampleOne` upstream. The returned `<head>` and `<body>` are inserted into the React shell layout. The Vue route follows the same steps.

## A framework-independent micro-app contract

The shell receives HTTP responses, so the upstream implementation can use any framework capable of SSR. These are examples, not required dependencies of this repository:

| Upstream framework | Typical UI ecosystem | How it participates |
| --- | --- | --- |
| Next.js | React | Serve a complete SSR HTML document at the configured upstream URL. |
| Remix | React | Serve SSR HTML for the rewritten pathname and its query. |
| TanStack Start | React | Expose an HTTP SSR response with its own client assets and hydration. |
| Nuxt | Vue | Serve SSR HTML and its own Vue hydration assets. |
| Astro | React, Vue, or Astro components | Serve HTML with any required islands and their assets. |

A different SSR framework can participate in the same way. The shell does not run the upstream's render function, share its component tree, or take ownership of its client-side state. It treats the upstream as an HTTP service.

An upstream should provide:

1. **A complete HTML document** containing `<head>` and `<body>`. `MicroAppHandler` parses these sections for composition. The shell sends `Accept: text/html` and removes conditional validators from the upstream copy of the request so it receives a complete body.
2. **Stable paths after rewriting.** The public sample prefix is removed before forwarding. The remaining pathname and query are preserved. An upstream can choose its own internal routing, but it must serve the path it receives.
3. **Resolvable assets and hydration scripts.** JavaScript, CSS, fonts, and images referenced by the HTML must load from URLs that work through the public host or from a suitable absolute asset origin. The upstream owns hydration of its own React, Vue, or Astro content.
4. **An agreed request boundary.** The shell forwards incoming request headers and cookies and changes the `Host` header to the upstream host. An integrated micro-app must decide which cookies and headers it needs and must not assume a browser request is sent directly to its internal origin.
5. **Response metadata when useful.** Optional `app-name` and `app-version` headers are read into shell metadata alongside the shell version.
6. **Trusted HTML.** The shell inserts upstream head and body as HTML. Only trusted, configured upstreams should be used; upstream content and scripts execute within the composed page.

The sample pages handle upstream 404 as a public 404 and other upstream failures as 502. They compute an ETag from the upstream body, app metadata, shell version, and demo-session state. A matching browser `If-None-Match` receives 304. Composed responses use `Cache-Control: private, no-cache` because the shell can vary by session.

This contract is intentionally about composition, not product APIs. The neutral Axios client under `src/core/infrastructure/http/` illustrates the repository-to-HTTP direction but has no active product consumer.

## React and Vue in the same shell

Astro can host both framework integrations. Sample one uses `src/components/react/SessionHeader.tsx` in `ReactMainLayout.astro`; sample two uses `src/components/vue/SessionHeader.vue` in `VueMainLayout.astro`. Both receive the same `signedIn` prop, render the same navigation and session label, and hydrate with `client:load`. `MicroAppFullPage.astro` and `MicroAppPage.astro` keep the existing Astro composition boundary between an upstream document and shared chrome.

The components are intentionally small. They show the integration points without embedding any product-specific UI. The shell's own style file is `src/assets/styles/shell.css`.

### Demo session flow

The sample cookie `demo_session=active` only controls the displayed session label. On each request, middleware reads the cookie into `Astro.locals.signedIn`; the Astro page reads it for composition and includes the state in its ETag. The header button sets or clears the cookie, then reloads for a fresh SSR response.

The client-side path follows the retained architecture:

```text
React or Vue header → Zustand or Pinia store → command → AuthRepository → demo cookie
```

This is a way to show cross-framework session coordination. It is not secure authentication: the cookie is set in browser JavaScript, is not HttpOnly, and grants no access. A real application would use a server-managed session and an explicit identity contract with its micro-apps.

## Runtime and supporting infrastructure

- **Fastify:** `server/server.mjs` serves the Astro build, static client files, and unmatched SSR requests. It redirects non-root trailing slashes with HTTP 308.
- **Observability:** `server/loadObserver.mjs` exposes Prometheus metrics at `/metrics` and records HTML request load and response timing. The upstream client records response timing by logical app name and logs failures without logging request cookies.
- **PWA:** Astro config includes the Vite PWA plugin; `src/service-worker/` contains a small asset-cache example and registration code. The public manifest uses neutral metadata and does not provide production app icons.
- **Capacitor:** `capacitor.config.ts` and `android/` retain a neutral Android wrapper scaffold pointed at the local development server. Native build behavior has not been validated; the web SSR example is the runnable focus.
- **Feature and integration examples:** The repository retains generic framework roots, feature-flag, storage, and HTTP-layer examples. The two sample routes are the active behavior to inspect first.

## Repository map

Start with [the first Astro route](src/pages/sample-one/[...path].astro), [the route controller](src/controllers/app-controllers/MainController.ts), [the gateway](src/utils/MicroAppsGateway.ts), and [the HTML handler](src/utils/MicroAppHandler.ts). The second Astro route uses the same flow with a Vue layout.

| Area | Main files |
| --- | --- |
| Route registration and rewrite | `src/controllers/app-controllers/MainController.ts`, `src/utils/decorators/Route.decorator.ts` |
| Upstream selection and forwarding | `src/utils/MicroAppsGateway.ts`, `MicroAppsRegistry.ts`, `MicroApp.ts` |
| HTML parsing and metadata | `src/utils/MicroAppHandler.ts` |
| Astro route responses | `src/pages/sample-one/[...path].astro`, `src/pages/sample-two/[...path].astro` |
| Shared composition and layouts | `src/components/MicroAppFullPage.astro`, `MicroAppPage.astro`, `src/layouts/` |
| React/Vue shell UI | `src/components/react/SessionHeader.tsx`, `src/components/vue/SessionHeader.vue` |
| Demo session state | `src/middleware/auth.middleware.ts`, `src/stores/`, `src/core/application/commands/authentication/`, `src/core/infrastructure/repositories/auth.repository.ts` |
| Fastify and metrics | `server/server.mjs`, `server/loadObserver.mjs` |
| Local upstream examples | `examples/upstreams.mjs` |

## Running the examples

Use Node.js 22 (see `.nvmrc`) and pnpm 10.19.0. `.env.example` contains local-only values. Copy it to `.env` only if you want to override them.

```bash
pnpm install
```

Start the two mock upstreams in one terminal:

```bash
node examples/upstreams.mjs
```

Start Astro in another terminal:

```bash
pnpm dev
```

Open [sample one](http://localhost:3333/sample-one/example?query=kept) and [sample two](http://localhost:3333/sample-two/example?query=kept). The upstream HTML shows the path and query it received, making the rewrite visible. Use the header button to switch between anonymous and demo-session labels. `/health-check` returns a local 200 even if an upstream is down.

| Setting | Default | Purpose |
| --- | --- | --- |
| `SAMPLE_ONE_URL` | `http://localhost:4101` | SSR HTML upstream for the React-composed route |
| `SAMPLE_TWO_URL` | `http://localhost:4102` | SSR HTML upstream for the Vue-composed route |
| `PUBLIC_API_URL` | `http://localhost:4101/api` | Optional neutral Axios example; not used by the active routes |
| `GROWTHBOOK_URL` | Local fallback in its example factory | Optional feature-flag example; not part of the active routes |

The build and quality commands are:

```bash
pnpm lint
pnpm type-check
pnpm build
pnpm preview
```

`pnpm preview` starts the built Fastify server in development mode on port 3333. It requires a successful build first. A local load-test sketch is in `k6-loadtest.js`.

### Package availability

The `@hydra-micro-front/features`, `ui`, `icons`, and `utils` dependencies are retained to show the shared-package boundary. Their public exports were unavailable in this checkout, so the simple headers use semantic HTML. Access to these packages may require a private package source. This public copy omits the private registry configuration and lockfile, so `pnpm install` may not succeed without that access. No production URLs or credentials are provided.

| Retained shared package | Version declared in `package.json` |
| --- | --- |
| `@hydra-micro-front/features` | `20.1.9` |
| `@hydra-micro-front/ui` | `9.1.3` |
| `@hydra-micro-front/icons` | `1.1.0` |
| `@hydra-micro-front/utils` | `0.9.8` |

## Extending the example

To add a third micro-app, follow the existing pattern instead of introducing a new router or HTTP layer:

1. Add its upstream URL setting in `src/config/routes.config.ts` and a local default or environment example.
2. Add a decorated public prefix in `MainController.ts`. Decide whether and how the pathname must be rewritten; preserve the query and forwarded request contract.
3. Add an Astro page under `src/pages/` that calls `MicroAppHandler` and chooses a composition layout. Keep a transparent-forwarding route separate if the new upstream should own the full response instead.
4. Add shared chrome only when it is a shell-wide concern. Search the existing `@hydra-micro-front/*` packages and local components before creating a new primitive.
5. Check overlapping route prefixes, trailing slashes, nested paths, upstream 404/5xx behavior, anonymous and session states, React and Vue layouts, and mobile and desktop presentation.
6. Update this README when the public route or integration contract changes.

The shell must remain unaware of product business rules. A new micro-app can change its own framework or deployment independently as long as it continues to satisfy the HTTP and HTML contract.

## Public-repository scope

This copy intentionally uses neutral routes and mock upstreams. Tracked environment files, private registry URLs, branded assets, product workflows, and generated Android build output were removed. The current working tree can be used as the basis for a **fresh Git repository**; the old Git history is not part of the sanitized example and should not be published with it.

The public sample emits no product analytics events and defines no product-specific API endpoints. Its active paths are the two composed sample routes and the local health check.
