# Project memory

## Product intent & audience

- Project: **Tripster** — a travel/tourism website built with Vite + React.
- Audience assumed to be travelers browsing trip offerings; exact scope not yet stated.

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- No explicit design direction given yet; existing codebase defines current visuals.

## Decisions, constraints & rationale

- User asked to run `npm install` and `npm run dev` without modifying existing files.
- Dependency install initially blocked by an esbuild version conflict; resolved via a compatible resolution strategy during install, no source files touched.
- Project builds cleanly after resolution; dev/preview server runs automatically.
- Constraint: avoid modifying existing files unless requested.

## Open questions & assumptions

- Assumed "Tripster" is the project's product/site name — confirm.
- Whether the esbuild workaround should be persisted in config (e.g., lockfile/overrides) or left as a one-off.
- Feature scope, target users, and design system preferences are unknown.