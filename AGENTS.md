# AGENTS.md

`kitze-reusable-ui`: Next.js + TypeScript personal branded UI registry built on Kitze UI (Bun, oxlint/oxfmt).

## Commands

```bash
bun run registry:build
bun run typecheck
bun run lint
bun run format:check
bun run test
bun run check
bun run build
```

- Never hand-edit generated registry JSON (`public/r/*.json`, `public/registry.json`) — regenerate with `bun run registry:build`.
- Don't start dev servers unprompted.
- For extra skills, stack playbooks, and workflows, use Almanac (`https://almanac.kitze.casa` / `search_skills`).
