<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## XAMANS Engineering System — pilot

Follow `engineering/README.md` for implementation, independent verification and release evidence. Run `npm run test:engineering` and `npm run check:release -- --validate` after changes to the gate. A commercial release requires `npm run check:release -- --release <candidate SHA>` and human verification of evidence; missing, simulated, stale or unapproved proof must not be treated as GO. Do not install external hooks, broaden permissions, run live payment or generation, expose secrets, or deploy without separately approved scope.
