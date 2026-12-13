# Instructions for coding agents

Read `README.md` and `package.json` before changing code. `README.md` is the canonical architecture, integration, routing, and operations reference. This repository is a public SSR microfrontend shell example. Keep the shell thin: routing, upstream HTML composition, shared chrome, session coordination, observability, PWA, and runtime behavior belong here; product workflows and product API rules belong upstream.

## Required approach

1. Check the working tree and preserve unrelated changes.
2. Trace the closest analogous route or component before editing. The two samples in `src/pages/` are the canonical routing examples.
3. Search existing usages and public exports of `@hydra-micro-front/features`, `ui`, `icons`, and `utils` before adding reusable UI or utilities. These packages may be unavailable locally; document that limitation rather than guessing exports.
4. Analyze shared changes across both routes, React and Vue layouts, desktop/mobile behavior, and anonymous/demo-session states. Keep SSR guards and hydration choices intact.
5. Preserve route precedence, path rewrites, forwarded headers/cookies, upstream status behavior, and the UI → store → command/repository → HTTP direction.
6. Scope CSS and browser effects narrowly. Never add company names, production endpoints, credentials, private registry URLs, or product business logic.
7. Update `README.md` when architecture, routing, integration contracts, ownership, or operations change.
8. Run `pnpm lint`, `pnpm type-check`, and `pnpm build` when dependencies are available. For SSR or runtime changes, also exercise `pnpm preview` with the two local sample upstreams. Report checks that could not run.

Do not deploy, release, edit production endpoints, or perform destructive Git history changes without explicit authorization. The `demo_session` cookie is illustrative only and must never be presented as real authentication.
