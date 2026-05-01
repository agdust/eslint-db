# eslint-db Project Plan 2026-04-12

## Vision

A comprehensive, typed, machine-readable database of ESLint rules across all major plugins. The database provides enough structured metadata — prefixed tags, scores, relationships, configs — that humans and AI agents can query it to build, maintain, and update ESLint configurations for any project with minimal effort.

**Nothing like this exists today.** Each plugin maintains its own docs. There is no cross-plugin search, no relationship graph, no structured quality scores, no unified query interface. `eslint-db` fills this gap.

---

## Resolved Design Decisions

| # | Question | Decision |
|---|----------|----------|
| Q1 | Tags vs Category | **Replace** `category` with prefixed `tags` (e.g., `category:error`, `scope:react`, `feature:function`) |
| Q2 | Rule Coverage | **All rules** for any plugin we pick. Not every plugin goes in the DB, but if it does, all its rules are described |
| Q3 | Rule Options | **Don't document options.** The `docs` field links to original docs for specifics |
| Q4 | Data vs Toolkit | **Pure data** package for now |
| Q5 | Deprecated Rules | **Include** deprecated rules, marked clearly |
| Q6 | Auto-Generation | **AI-agent populated, human-reviewed.** No placeholder values — unknown fields left null |
| Q7 | First Release Scope | **Top 15 plugins** |
| Q8 | Smoke Tests | **Drop for now** — not a priority |
| Q9 | Version Tracking | **`verifiedVersion`** on PluginData only |
| Q10 | Audit Exit Code | **Fail only on drift + removed rules.** Uncatalogued rules are informational |

---

## Current State (April 2026)

| Metric | Value |
|---|---|
| Plugins catalogued | 3 (eslint, typescript-eslint, unicorn) |
| Rules catalogued | 45 of ~484 available in those 3 plugins |
| Relationships | 13 entries |
| Configs modeled | 5 (eslint/recommended, ts-eslint/recommended+strict+stylistic, unicorn/recommended) |
| Tests | 739 passing (data integrity only) |
| Metadata drifts | 10 (eslint core — description formatting + hasSuggestions) |
| CI | None |
| npm publish | Not configured |
| Uncommitted work | Restructuring from flat files to directory-per-rule layout |

---

## DONE: ~~Phase 0: Stabilize Foundation~~

**Goal**: Get current work committed, drifts fixed, build green.

### 0.1 Fix Metadata Drifts
- Update 8 eslint rule descriptions to use backtick formatting (match plugin meta)
- Fix `eqeqeq.hasSuggestions` and `no-unused-vars.hasSuggestions` to `true`
- Run `npm run audit` and confirm 0 drifts for all 3 plugins

### 0.2 Commit Restructuring
- Stage and commit the directory-per-rule restructuring
- Stage and commit context/, CLAUDE.md, package.json changes

### 0.3 Package.json Hygiene
- Add `"files": ["dist"]` to limit npm publish scope
- Add `"license"` field
- Add `"repository"`, `"author"`, `"keywords"` fields

---

## DONE^ ~~Phase 1: Schema Evolution~~

**Goal**: Extend the type system to support the full vision.

### DONE ~~1.1 Prefixed Tag System~~

Replace `category: RuleCategory` with `tags: RuleTag[]`.

Tags use a `group:value` prefix system:

```typescript
export type RuleTag =
  // category: — what kind of problem does it address?
  | "category:error"          // catches bugs or runtime errors
  | "category:best-practice"  // enforces patterns that avoid subtle bugs
  | "category:style"          // enforces cosmetic/formatting preferences
  | "category:naming"         // enforces naming conventions
  | "category:performance"    // prevents patterns with measurable perf impact
  | "category:security"       // prevents security vulnerabilities
  | "category:a11y"           // enforces accessibility best practices
  // scope: — what ecosystem/runtime does it apply to?
  | "scope:typescript"
  | "scope:react"
  | "scope:vue"
  | "scope:svelte"
  | "scope:astro"
  | "scope:node"
  | "scope:browser"
  // feature: — what code area does it address?
  | "feature:variable"
  | "feature:import"
  | "feature:async"
  | "feature:regex"
  | "feature:type"
  | "feature:dom"
  | "feature:testing"
  | "feature:class"
  | "feature:function"
  | "feature:module"
  | "feature:array"
  | "feature:object"
  | "feature:string"
  | "feature:number"
  | "feature:error-handling";
```

### DONE ~~1.2 Nullable Curated Fields~~

Since AI agents populate data and unknown fields must be left empty (not filled with placeholders):

```typescript
export interface RuleData {
  // --- Syncable fields (auto-populated from plugin meta) ---
  name: string;
  description: string;
  type: RuleType;
  deprecated: boolean;
  replacedBy: string[];
  fixable: FixableBy;
  hasSuggestions: boolean;
  requiresTypeChecking: boolean;
  recommended: boolean | "strict" | "stylistic";
  docs: string;

  // --- Curated fields (nullable until human-reviewed) ---
  tags: RuleTag[];                           // replaces category
  complexity: Complexity | null;             // null = not yet assessed
  usefulness: Usefulness | null;             // null = not yet assessed
  controversiness: Controversiness | null;   // null = not yet assessed
}
```

### DONE: ~~1.3 Version Tracking~~

```typescript
export interface PluginData {
  // ... existing fields
  verifiedVersion: string;  // npm version this data was last verified against
}
```

### DONE: ~~1.4 Enhanced Relationships~~

Add `"conflict"` and `"replacement"` types:

```typescript
export type RelationshipType =
  | "identical" | "semi-identical"
  | "opposite" | "superset" | "subset"
  | "related" | "conflict" | "replacement";
```

### DONE: ~~1.5 Remove Old Types~~

- Remove `RuleCategory` type entirely
- Remove `category` field from `RuleData`
- Clean up test assertions for the old field

### DONE: ~~1.6 Update Data Integrity Tests~~

- Tags: validate each tag matches `RuleTag` type, array can be empty (for unreviewed rules)
- Curated fields: allow `null` (not yet assessed)
- Plugin `verifiedVersion`: validate present and non-empty
- Relationship types: add `"conflict"` and `"replacement"` to valid list

### DONE: ~~1.7 Migrate Existing 45 Rules~~

- Map each old `category` value to appropriate `tags`
- Keep existing curated scores (they were already human-assessed)
- Update every `rule.ts` file
- Update `context/adding-plugins.md` schema reference and templates to match current types

---

## Phase 2: Tooling & Automation

**Goal**: Build the tools that make data population fast and reliable.

### DONE: ~~2.1 Rule Scaffold Generator~~

Script: `npm run generate -- --plugin <name>`

What it does:
1. Reads plugin metadata via the plugin loader
2. For every rule not yet in the DB, generates `rule.ts` with:
   - All 10 syncable fields pre-filled from plugin meta
   - `tags: []` (empty — awaiting human review)
   - `complexity: null`, `usefulness: null`, `controversiness: null`
3. Updates plugin `index.ts` with new imports
4. Prints a summary for human review

No placeholder values. Unknown = null/empty.

### ~~2.2 Enhanced Audit Script~~

- **Exit code**: Only fail on metadata drift and removed rules (not uncatalogued rules)
- **`--fix` mode**: Auto-update rule.ts files when syncable fields drift
- **JSON output**: `--json` flag for machine-readable output

### ~~2.3 Relationship Discovery Helper~~

Script: `npm run discover-relationships -- --rule <plugin/rule-name>`

Heuristics:
- Name matching: same rule name across plugins → likely `identical`
- Description similarity → likely `related`
- Deprecated `replacedBy` chains → `replacement` relationship

Output: suggested relationships for human review.

---

## Phase 3: Data Population

**Goal**: Fill the database. All rules for every picked plugin.

### Priority Order

| Priority | Plugin | Package | Approx Rules |
|---|---|---|---|
| **Existing** | ESLint core | `eslint` | ~290 |
| **Existing** | typescript-eslint | `typescript-eslint` | ~134 |
| **Existing** | Unicorn | `eslint-plugin-unicorn` | ~58 |
| **P1** | Import-X | `eslint-plugin-import-x` | ~47 |
| **P1** | React Hooks | `eslint-plugin-react-hooks` | ~17 |
| **P1** | React | `eslint-plugin-react` | ~50 |
| **P1** | JSX A11y | `eslint-plugin-jsx-a11y` | ~47 |
| **P2** | Node (n) | `eslint-plugin-n` | ~47 |
| **P2** | Promise | `eslint-plugin-promise` | ~14 |
| **P2** | Jest | `eslint-plugin-jest` | ~56 |
| **P2** | Vitest | `@vitest/eslint-plugin` | ~67 |
| **P3** | Vue | `eslint-plugin-vue` | ~170 |
| **P3** | Stylistic | `@stylistic/eslint-plugin` | ~94 |
| **P3** | RegExp | `eslint-plugin-regexp` | ~94 |
| **P3** | Security | `eslint-plugin-security` | 14 |

### DONE: ~~3.1 Complete Existing Plugins~~

Expand from 45 rules to ALL rules for the 3 existing plugins (~484 total):
- **ESLint core**: 18 → ~290 rules (including deprecated, excluding removed)
- **typescript-eslint**: 14 → ~134 rules
- **Unicorn**: 13 → ~58 rules

### DONE: ~~3.2 Add P1 Plugins (Import-X, React ecosystem)~~

~161 new rules across 4 plugins.

Per-plugin workflow:
1. `npm install --save-dev <package>`
2. Add plugin loader to `plugin-loaders.ts`
3. Run scaffold generator
4. AI agent fills curated fields (tags, scores) — human reviews
5. Add relationships to existing rules
6. Run audit to confirm 0 drift

### DONE: ~~ 3.3 Add P2 Plugins (Node, Promise, Testing)~~

~184 new rules across 4 plugins. Same workflow.

### DONE: ~~3.4 Add P3 Plugins (Vue, Stylistic, RegExp, Security)~~

~372 new rules across 4 plugins. Same workflow.

---

## Phase 4: Polish & Distribution

### 4.1 Package.json Finalization
- `"files": ["dist"]`
- License, repository, keywords
- Semantic versioning: minor for new rules/plugins, major for schema changes

### 4.2 Documentation
- Auto-generated docs from the DB
- Rule explorer (static site)
- Integration guide for AI agents

### 4.3 Freshness Automation
- Dependabot / Renovate for plugin version bumps
- CI job that runs audit on version bumps

### 4.4 npm Publish
- Publish v1.0 when top 15 plugins are fully populated

---

## Execution Order

```
Phase 0 ──→ Phase 1 ──→ Phase 2 ──→ Phase 3.1 ──→ 3.2 ──→ 3.3 ──→ 3.4 ──→ Phase 4
```

Phases 0 and 1 are sequential and blocking — get the schema right before populating.
Phase 2 (tooling) enables Phase 3 (population) — build the generator first.
Phase 3 sub-phases can proceed incrementally.
Phase 4 runs in parallel with late Phase 3.

---

## Key Design Principles

1. **Machine-readable first.** Every piece of data should be typed and queryable. No prose-only metadata.
2. **Syncable vs curated split.** Clearly separate auto-verified fields from human-judgment fields. Unknown curated fields are null, not fake.
3. **Relationships are first-class.** The cross-plugin relationship graph is the most unique value this database provides.
4. **All rules for picked plugins.** If a plugin is in the DB, every rule is described. Quality comes from plugin selection, not rule cherry-picking.
5. **Audit keeps data honest.** The audit script catches drift before it ships. It fails on real problems (drift, removals), not on intentional gaps.
6. **AI-agent-friendly.** Every design decision should consider: "Can an AI agent use this to build a good ESLint config?"
7. **Prefixed tags over single categories.** Multi-dimensional classification enables flexible queries. `category:error + scope:typescript` beats a single `"typescript"` category.
