# eslint-db

A typed catalogue of ESLint plugins, rules, configs, and relationships. ESLint 9+ flat config only — does not support ESLint < 9.

## Commands

```bash
npm run build     # tsc
npm test          # vitest run
npm run lint      # eslint .
npm run audit     # compare db data against installed plugins, report differences
npm run dev:site      # astro dev server for the site
npm run build:site    # astro build → site/dist/
npm run preview:site  # preview built site
```

## Architecture

TypeScript source in `src/`, compiled to `dist/`. ES module output.

- `src/types.ts` — Core types: `RuleData`, `PluginData`, `ConfigData`, `RuleRelationship`
- `src/index.ts` — Main entry: re-exports types, plugin data, relationships, and a `plugins` record
- `src/plugins/` — One file per plugin (`eslint.ts`, `typescript-eslint.ts`, `unicorn.ts`, etc.) with curated rule/config data
- `src/relationships.ts` — Cross-plugin rule relationships (identical, superset, related, etc.)
- `src/scripts/audit.ts` — Dev tool: introspects installed plugins and diffs against db data (excluded from build)
- Tests in `src/__tests__/`

## Conventions

- Package manager: **npm**
- ESM package (`"type": "module"`)
- Test framework: **Vitest**
- When adding a new plugin: create a file in `src/plugins/`, export it from `src/index.ts`

## Restrictions

DO NOT perform any git operations ever. Never commit anything, only edit files.
