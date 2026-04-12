# Open Questions before initial plan 2026-04-12

Decisions needed before or during implementation. Please answer inline or delete the question once resolved.

---

## Q1: Tags vs Category

The current `category` field is a single enum value per rule (e.g., `"possible-errors"`, `"typescript"`, `"imports"`). The problem is that it mixes orthogonal dimensions: is `@typescript-eslint/no-floating-promises` a `"typescript"` rule or a `"possible-errors"` rule? It's both.

**Proposal**: Replace `category` with a multi-value `tags: string[]` system. Tags would come from a defined taxonomy but a rule can have several. Example: `no-floating-promises` would get `["errors", "async", "typescript"]`.

**Options**:
- **(A)** Replace `category` entirely with `tags` — cleaner, but breaking change
- **(B)** Keep `category` as the "primary" classification, add `tags` as supplemental — backwards compatible but redundant
- **(C)** Other idea?

**Your answer**:

Yes, use tags. If tags aer grouped, tags should have a prefix, e.g.  `type:error`, `scope:node`, `scope:react`, `feature:function` etc

---

## Q2: Rule Coverage Target

Currently we catalogue a curated subset of each plugin's rules (e.g., 18 out of 292 ESLint core rules). The adding-plugins spec says "curated database — not every rule gets catalogued."

For the vision of AI-driven config generation, more coverage = better recommendations. But curating 1000+ rules across 15+ plugins is a lot of work.

**Options**:
- **(A)** Stay highly curated (~30-50% of important rules per plugin) — quality over quantity
- **(B)** Catalogue all non-deprecated rules, but curated fields (complexity/usefulness/controversiness) can initially be approximate and refined over time
- **(C)** Two tiers: "curated" rules with full human-assessed scores, and "indexed" rules with only syncable metadata and auto-generated placeholder scores

**Your answer**:

If we pick some plugin, let's describe all its rules. Not every plugin will be taken into db, o the pther side.

---

## Q3: Rule Options Documentation

Many rules have configuration options (e.g., `no-unused-vars` has `{ vars, args, ignoreRestSiblings, ... }`). These options are critical for config generation — telling an AI agent *which* options to set is as important as *which* rules to enable.

**Options**:
- **(A)** Don't document options — keep the DB focused on rule metadata, let consumers read docs
- **(B)** Document key options for curated rules as a structured field (e.g., `options: { schema: [...], commonPresets: [...] }`)
- **(C)** Start without options, design the schema later once we have more data and use cases

**Your answer**:

Dont doument options, but we need a mechanism for directing users to the original docs. So field for link to specific rules would be more useful for consumer

---

## Q4: Config Generation — Data Package or Toolkit?

Should `eslint-db` stay as a pure typed data package (consumers query it and build their own configs), or should it also ship utilities for generating ESLint flat config objects?

**Options**:
- **(A)** Pure data — export types, rules, relationships, and let consumers build on top
- **(B)** Data + query helpers — export filter/search functions (e.g., `getRulesByTags(["errors", "typescript"])`, `getRecommendedConfig("strict")`)
- **(C)** Full toolkit — include flat config generation utilities (e.g., `buildConfig({ plugins: ["eslint", "@typescript-eslint"], preset: "strict", exclude: ["style"] })`)

**Your answer**:

Pure data for now

---

## Q5: Deprecated Rules

Should deprecated rules be included in the database? They have value for relationship tracking (replacement chains like `no-return-await` → `@typescript-eslint/return-await`) and for migration tooling.

**Options**:
- **(A)** Exclude deprecated rules entirely — keep the DB clean
- **(B)** Include deprecated rules but mark them clearly — useful for migrations
- **(C)** Include deprecated rules only when they have a `replacedBy` pointing to a catalogued rule

**Your answer**:

Yes, deprecated also should be described

---

## Q6: Auto-Generation Script

Adding rules manually is slow. We could build a script that reads plugin metadata and generates `rule.ts` scaffold files automatically, with syncable fields pre-filled and curated fields set to placeholder values (e.g., `complexity: 3, usefulness: 3, controversiness: 3`).

**Options**:
- **(A)** Build it — speed up data population massively, refine curated scores later
- **(B)** Don't build it — manual curation ensures quality from the start
- **(C)** Build it but require a human review pass before merging (generate → review → commit)

**Your answer**:

Population will obviously be automated by AI agents, but do not populate unknown fields with placeholder values. If something is unknown, leave it empty. Also Human review is required for rule to be added

---

## Q7: Scope of First Release (v0.1 / v1.0)

What should we aim for before considering the DB "useful enough" for a v1.0 npm publish?

**Options**:
- **(A)** Current 3 plugins fully complete (all worthwhile rules catalogued) + solid infrastructure — small but reliable
- **(B)** Top 8 plugins (eslint, typescript-eslint, unicorn, import-x, react, react-hooks, n, promise) — covers the most common stack
- **(C)** Top 15 plugins from the ecosystem — comprehensive coverage for most projects
- **(D)** Other threshold?

**Your answer**:

top 15 is cool

---

## Q8: Smoke Tests for Framework-Specific Rules

React, Vue, Svelte rules need special parsers/transforms to run. Smoke-testing `eslint-plugin-react` requires JSX fixtures; `eslint-plugin-vue` requires `.vue` file parsing.

**Options**:
- **(A)** Write smoke tests for all plugins, install the necessary parsers as devDependencies
- **(B)** Only write smoke tests for "universal" plugins (eslint, typescript-eslint, unicorn, import-x, n, promise), skip framework-specific ones
- **(C)** Write smoke tests for all but make framework-specific ones opt-in (skip in CI if parser not installed)

**Your answer**:

Drop tests entirely, not a priority for now

---

## Q9: Version Tracking Depth

How deep should version tracking go?

**Options**:
- **(A)** Track only the plugin version the data was last verified against (a `verifiedVersion` field on `PluginData`)
- **(B)** Also track per-rule version info (`since` field = version when the rule was introduced)
- **(C)** Full changelog: track when rules were added, deprecated, options changed — essentially a version history

**Your answer**:
A
---

## Q10: Audit Script — Strict vs Lenient Exit Code

Currently `npm run audit` exits with code 1 if *any* differences exist (including "new rules" that we intentionally chose not to catalogue). This means audit always fails unless we catalogue 100% of rules.

**Options**:
- **(A)** Only fail on metadata drift and removed rules — new uncatalogued rules are informational only
- **(B)** Add an explicit "ignored rules" list per plugin so we can acknowledge uncatalogued rules without failing
- **(C)** Keep current behavior — treat it as a reporting tool, not a CI gate
- **(D)** Make it configurable with flags (e.g., `--strict` fails on everything, `--drift-only` only fails on drift)

**Your answer**:

A
