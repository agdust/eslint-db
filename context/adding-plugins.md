# Adding New Plugins to eslint-db

This document defines the requirements, schema, and process for adding new ESLint plugins to the eslint-db catalogue. Follow it to ensure every plugin is added consistently.

---

## 1. Pre-Qualification Criteria

A plugin must pass **all** of the following gates before any code is written.

### Maintenance

- Published to npm within the last **12 months**
- Maintainer activity (commits, issues, releases) within the last **6 months**
- At least **2 contributors** or maintained under a recognized org/team
- **OSI-approved license** (MIT, Apache-2.0, BSD, ISC, etc.)

### ESLint 9+ Flat Config

- Works via `import plugin from "eslint-plugin-xxx"` in flat config (or equivalent for scoped packages)
- `peerDependencies` must allow `eslint >= 9`
- Configs must be objects — no legacy string refs (`"plugin:xxx/recommended"`)

### Unique Value

- Must not substantially duplicate rules already in the database
- If overlap exists, the plugin must provide enough distinct, valuable rules to justify inclusion

### Rule Selection Policy

This is a **curated** database — not every rule gets catalogued. Include rules that are:

- Commonly enabled in real-world configs
- Broadly useful across project types
- Part of `recommended` or other official configs
- Involved in interesting relationships with existing rules

Exclude:

- Deprecated rules that have existing replacements
- Extremely niche rules with very narrow applicability

A plugin must have at least **5 rules** worth cataloguing to justify an entry.

### No Hard Download Threshold

Additions are manual and judged case-by-case on quality and relevance. There is no minimum npm download count.

---

## 2. Schema Reference

### PluginData Fields

```typescript
interface PluginData {
  name: string;            // ESLint namespace prefix, e.g. "unicorn", "@typescript-eslint"
  packageName: string;     // npm package name, e.g. "eslint-plugin-unicorn", "typescript-eslint"
  description: string;     // One-line description of the plugin
  url: string;             // Plugin homepage or documentation URL
  npmUrl: string;          // https://www.npmjs.com/package/<packageName>
  verifiedVersion: string; // npm version this data was last verified against
  rules: Record<string, RuleData>;
  configs: Record<string, ConfigData>;
}
```

**Conventions:**

- `name` is the ESLint namespace prefix used in config files (e.g. `"unicorn"`), **not** the npm package name.
- For scoped plugins like typescript-eslint, `name` is `"@typescript-eslint"` and `packageName` is `"typescript-eslint"`.
- `npmUrl` must follow the pattern `https://www.npmjs.com/package/<packageName>`.

### RuleData Fields

```typescript
interface RuleData {
  // --- Syncable fields (verified by audit script) ---
  name: string;                // Rule name without plugin prefix, e.g. "no-console"
  description: string;         // From plugin meta.docs.description
  eslintType: EslintType;      // From plugin meta.type — "problem" | "suggestion" | "layout"
  isDeprecated: boolean;       // From plugin meta.deprecated
  replacedBy: string[];        // From plugin meta.replacedBy
  hasAutoFix: boolean;         // From plugin meta.fixable (true if fixable)
  hasSuggestions: boolean;     // From plugin meta.hasSuggestions
  requiresTypeChecking: boolean; // From plugin meta.docs.requiresTypeChecking
  belongsToSet: RuleSet | null;  // From plugin meta.docs.recommended — "recommended" | "strict" | "stylistic" | null
  docs: string;                // From plugin meta.docs.url

  // --- Curatorial gate ---
  validated: boolean;          // Default false. See "Validation gate" below.

  // --- Curated fields (require human judgment, nullable until assessed) ---
  tags: RuleTag[];             // See tag taxonomy in section 3
  rates: RuleRates;            // See rating scales in section 3
}
```

**Syncable fields** are the 10 fields that the audit script (`npm run audit`) can verify automatically against the installed plugin. When the plugin provides this data in its `meta` object, use those values. See section 6 for handling missing metadata. Use the enum-like `eslintTypes` and `sets` objects from `types.ts` instead of string literals.

**Curated fields** require human assessment. See section 3 for how to rate them. If a curated field has not been assessed yet, set it to `null` (for individual ratings) or `[]` (for tags).

**Validation gate** — every rule carries a `validated: boolean` that gates whether downstream consumers (the site, query helpers, AI agents) should surface its curated fields. New scaffolds and any LLM-generated content **must** start with `validated: false`. A reviewer flips it to `true` only after visually verifying the tags, rates, and any cross-rule relationships involving the rule. Until then, consumers hide tags, rates, and relationships from end users — only the syncable fields and the rule's name/description/docs are surfaced.

### ConfigData Fields

```typescript
interface ConfigData {
  name: string;          // Must match the key in the configs record, e.g. "recommended"
  description: string;   // One-line description of the config
  rules: Record<string, RuleSeverity | [RuleSeverity, ...unknown[]]>;
}
```

**Constraint:** Every rule key in `config.rules` must exist in the plugin's `rules` record. This is enforced by the data integrity tests. Partial configs are acceptable — you do not need to catalogue every rule in the config, only the ones you've included in the plugin's `rules` record.

---

## 3. Curated Field Assessment Guide

### Tag Assignment

Each rule gets a `tags: RuleTag[]` array. Tags use a `group:value` prefix system across three dimensions. A rule should have **at least one `category:` tag** and may have additional `scope:` and `feature:` tags. Use the enum-like `tags` object from `types.ts` (e.g. `tags.category.error`) instead of string literals.

#### `category:` tags — what kind of problem does the rule address?

| Tag | When to use | Examples |
|---|---|---|
| `category:error` | Catches code that is almost certainly a bug or will throw at runtime. **Test:** would a normal program ever want this? | `no-debugger`, `no-constant-condition`, `no-floating-promises`, `no-fallthrough`, `no-unreachable`, `no-undef` |
| `category:bug-prevention` | Bans patterns whose misuse is a common source of hard-to-debug bugs, even if the code itself runs fine. Sits between `error` and `best-practice`. **Test:** the code works, but does the pattern frequently lead to subtle bugs? | `eqeqeq`, `no-implicit-coercion`, `no-bitwise`, `no-param-reassign`, `no-mixed-operators`, `no-return-assign`, `no-shadow`, `radix` |
| `category:best-practice` | Enforces a substantive code change that affects what the program does or what programs are allowed — adds branches, restricts mutation, requires handling. **Test:** does enforcing the rule change runtime behavior or rule out a class of programs? | `default-case`, `prefer-const`, `no-var`, `consistent-return`, `require-await`, `no-throw-literal` |
| `category:style` | Pure visual formatting — whitespace, punctuation, line breaks, character choices. **Test:** would a formatter (Prettier, dprint) make this rule redundant? | `semi`, `indent`, `quotes`, `comma-dangle`, `*-spacing`, `eol-last`, `max-len`, `no-trailing-spaces`, `linebreak-style` |
| `category:convention` | Code-shape or expression-form choices with no behavioral impact — picks between equivalent ways to express the same intent. Covers naming and "how we write it". **Test:** does the rule pick one of several semantically equivalent expressions? | `camelcase`, `naming-convention`, `filename-case`, `prevent-abbreviations`, `no-null`, `no-useless-undefined`, `curly`, `prefer-template`, `prefer-ternary`, `no-nested-ternary`, `no-confusing-arrow`, `consistent-type-imports`, `member-delimiter-style`, `jsx-pascal-case`, `jsx-self-closing-comp`, `no-else-return` |
| `category:performance` | Prevents patterns with measurable perf impact | *(none catalogued yet)* |
| `category:security` | Prevents security vulnerabilities | `no-eval`, `no-implied-eval` |
| `category:a11y` | Enforces accessibility best practices | *(none catalogued yet)* |

##### Borderline cases and how to call them

The boundary between adjacent categories is the most common source of mis-tagging. Rules of thumb:

- **`style` vs `convention`.** Both are non-behavioral. The cut is *what is being chosen*. `style` chooses between visual variants of the *same code* (where do spaces go, do we use `'` or `"`, do we put trailing commas). `convention` chooses between *different ways of writing the code* that compile/run equivalently (`if (x) { y; }` vs `if (x) y;`, `null` vs `undefined`, `\`foo${x}\`` vs `"foo" + x`, `import type X` vs `import { type X }`). A formatter can do `style`. A formatter generally cannot do `convention` because the choice is at the AST level, not the token level. → `curly`, `no-null`, `prefer-template`, `prefer-ternary`, `consistent-type-imports`, `jsx-self-closing-comp` are all `convention`, not `style`.

- **`convention` vs `best-practice`.** Both can change AST shape. The cut is *whether behavior changes*. `prefer-const` is `best-practice` because `const` actually disallows reassignment — it rules out programs `let` would allow. `no-var` is `best-practice` because `var` has different scoping than `let`/`const` (real semantic difference). `no-else-return` is `convention` because `if (x) return a; else return b` and `if (x) return a; return b` are exactly equivalent. `default-case` is `best-practice` because forcing a `default:` clause makes the developer decide what happens for unhandled values (changes the set of programs that pass review).

- **`convention` vs `bug-prevention`.** If the *only* reason for the rule is "we agreed", it's `convention`. If the rule exists because the banned pattern is a known bug source, it's `bug-prevention`. `no-mixed-operators` is `bug-prevention` (precedence confusion is a real bug source), not `convention`. `no-bitwise` is `bug-prevention` (`|` vs `||` typos are a classic bug), even though some teams ban bitwise purely as convention — when in doubt, prefer the category that explains the rule's *origin*, not just one team's reason for adopting it.

- **Multiple categories.** A rule may carry more than one `category:` tag if both genuinely apply. `no-eval` is both `bug-prevention` (eval'd code can have surprising bugs) and `security` (XSS vector); both tags are appropriate. Don't pile on tags speculatively, but don't be afraid to use two when the rule has two distinct justifications.

- **Naming as a sub-case of convention.** Naming rules (`camelcase`, `naming-convention`, `filename-case`, `prevent-abbreviations`, `jsx-pascal-case`, `id-length`, etc.) are all `convention`. There is no separate `category:naming` — naming is the canonical example of a convention.

#### `scope:` tags — what ecosystem/runtime does it apply to?

| Tag | When to use | Examples |
|---|---|---|
| `scope:typescript` | Rule is TypeScript-specific or type-checking-aware | `no-explicit-any`, `no-floating-promises`, `consistent-type-imports` |
| `scope:react` | Rule is React-specific | *(none catalogued yet)* |
| `scope:vue` | Rule is Vue-specific | *(none catalogued yet)* |
| `scope:svelte` | Rule is Svelte-specific | *(none catalogued yet)* |
| `scope:astro` | Rule is Astro-specific | *(none catalogued yet)* |
| `scope:node` | Rule is Node.js-specific | `prefer-node-protocol` |
| `scope:browser` | Rule is browser-specific | *(none catalogued yet)* |

#### `feature:` tags — what code area does it address?

| Tag | When to use | Examples |
|---|---|---|
| `feature:variable` | Variable declarations, scoping, shadowing | `no-unused-vars`, `no-shadow`, `no-var`, `prefer-const` |
| `feature:import` | Import/export statements | `no-duplicate-imports`, `consistent-type-imports`, `prefer-node-protocol` |
| `feature:async` | Promises, async/await | `no-floating-promises`, `no-misused-promises` |
| `feature:regex` | Regular expressions | `better-regex` |
| `feature:type` | Type system features | `no-explicit-any`, `no-unsafe-assignment` |
| `feature:dom` | DOM-related | *(none catalogued yet)* |
| `feature:testing` | Test-related | *(none catalogued yet)* |
| `feature:class` | Class declarations and methods | *(none catalogued yet)* |
| `feature:function` | Function declarations and expressions | *(none catalogued yet)* |
| `feature:module` | Module system patterns | *(none catalogued yet)* |
| `feature:array` | Array methods and patterns | `no-array-for-each`, `prefer-array-flat-map` |
| `feature:object` | Object patterns | *(none catalogued yet)* |
| `feature:string` | String patterns | `prefer-template` |
| `feature:number` | Number patterns | `prefer-number-properties` |
| `feature:error-handling` | Error handling patterns | `error-message` |

#### Tagging guidelines

- Every rule must have **at least one `category:` tag**.
- Use **multiple tags** when a rule spans dimensions. E.g., `@typescript-eslint/no-floating-promises` gets `["category:error", "scope:typescript", "feature:async"]`.
- `scope:` tags are only for rules that genuinely require that ecosystem. A rule that works everywhere (like `no-console`) gets no scope tag, even if it's included via a framework-specific plugin.
- For unreviewed rules (auto-generated scaffolds), `tags` may be `[]` (empty array).

### Simplicity Scale (1-5)

How simple and direct is this rule to understand, configure, and work with? **Higher = simpler.**

| Score | Meaning | Anchor rules |
|---|---|---|
| **1** | Very complex — cross-file analysis, data flow, intricate behavior | `import-x/no-cycle` (1) |
| **2** | Complex — many heuristics, large configuration surface | `naming-convention` (2), `react-hooks/exhaustive-deps` (2), `no-misused-promises` (2) |
| **3** | Moderate — meaningful configuration or multi-node tracking | `no-unused-vars` (3), `strict-boolean-expressions` (3), `no-restricted-syntax` (3), `no-floating-promises` (3), `better-regex` (3), `prevent-abbreviations` (3) |
| **4** | Simple — basic options, easy to understand | `prefer-const` (4), `no-dupe-else-if` (4), `no-redeclare` (4) |
| **5** | Trivial — single AST pattern, obvious what it does | `no-debugger` (5), `no-console` (5), `eqeqeq` (5), `no-null` (5) |

### Usefulness Scale (1-5)

How broadly valuable is this rule across different projects?

| Score | Meaning | Anchor rules |
|---|---|---|
| **1** | Niche — formatting nitpick or very specific circumstances | `quotes` (1), `jsx-newline` (1), `line-comment-position` (1) |
| **2** | Somewhat useful — helps in certain project types or styles | `no-null` (2), `naming-convention` (2), `prevent-abbreviations` (2), `better-regex` (2) |
| **3** | Moderately useful — many projects benefit but not essential | `no-console` (3), `strict-boolean-expressions` (3), `no-restricted-syntax` (3) |
| **4** | Very useful — most projects should consider enabling | `no-unused-vars` (4), `eqeqeq` (4) |
| **5** | Essential — catches crashing bugs or security holes | `no-debugger` (5), `no-floating-promises` (5) |

### Consensus Scale (1-5)

How much practitioners agree on whether this rule should be enabled. **Higher = more consensus.**

| Score | Meaning | Anchor rules |
|---|---|---|
| **1** | Highly debated — strong camps for and against | `prevent-abbreviations` (1), `no-null` (1) |
| **2** | Controversial — frequently debated, many teams disable | `strict-boolean-expressions` (2), `naming-convention` (2) |
| **3** | Mixed opinions — reasonable people disagree | `no-console` (3), `no-implicit-coercion` (3), `camelcase` (3), `max-depth` (3) |
| **4** | Broadly accepted — occasional legitimate reasons to disable | `no-restricted-syntax` (4), `no-unused-vars` (4), `eqeqeq` (4), `better-regex` (4) |
| **5** | Universally agreed — almost nobody disables this | `no-debugger` (5), `no-floating-promises` (5) |

### Reliability Scale (1-5)

How much you can rely on the rule's signal without thinking. **Higher = more reliable** (fewer false positives, fewer inline disables needed).

| Score | Meaning | Anchor rules |
|---|---|---|
| **1** | Heuristic-heavy, frequent false positives, many inline disables | `security/detect-object-injection` (1) |
| **2** | Often needs inline disables to silence legitimate exceptions | `class-methods-use-this` (2), `no-magic-numbers` (2), `prevent-abbreviations` (2), `strict-boolean-expressions` (2) |
| **3** | Mostly right, some legitimate exceptions | `no-console` (3), `no-unused-vars` (3), `no-null` (3), `naming-convention` (3) |
| **4** | Rarely wrong, occasional edge case | `eqeqeq` (4), `no-floating-promises` (4), `better-regex` (4) |
| **5** | Always right, zero false positives | `no-debugger` (5), `no-restricted-syntax` (5) |

### Assessment Process

1. **Read the rule's documentation** thoroughly
2. **Check GitHub issues** for the rule — frequent complaints or requests to change defaults indicate lower `consensus`; reports of false positives indicate lower `reliability`
3. **Compare against anchor rules** in the tables above
4. **Justify outlier ratings** in your PR if any score differs significantly from what the anchor rules would suggest. Remember: all rates use **higher = better**, so a `consensus: 5` means "no one disputes it" and `consensus: 1` means "perennial argument"

---

## 4. File Structure and Naming

### Directory Layout

```
src/plugins/<plugin-name>/
  index.ts                          # Plugin index — exports PluginData
  rules/
    <rule-name>/
      rule.ts                       # Rule data — exports RuleData
    <another-rule>/
      rule.ts
```

- `<plugin-name>` matches the npm package name minus the `eslint-plugin-` prefix (e.g. `unicorn` for `eslint-plugin-unicorn`). For scoped packages, use the scope-less identifier (e.g. `typescript-eslint` for `typescript-eslint`).
- `<rule-name>` matches the rule's `name` field (e.g. `no-console`, `prefer-const`).

### Rule File Template

```typescript
// src/plugins/<plugin-name>/rules/<rule-name>/rule.ts
import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "<rule-name>",
  description: "<description from plugin meta>",
  eslintType: eslintTypes.<problem|suggestion|layout>,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: <true | false>,
  hasSuggestions: <true | false>,
  requiresTypeChecking: <true | false>,
  belongsToSet: <sets.recommended | sets.strict | sets.stylistic | null>,
  docs: "<docs URL>",
  validated: false,
  tags: [tags.category.<tag>, ...],
  rates: {
    simplicity: <1-5 | null>,
    usefulness: <1-5 | null>,
    consensus: <1-5 | null>,
    reliability: <1-5 | null>,
  },
};
```

### Plugin Index Template

```typescript
// src/plugins/<plugin-name>/index.ts
import type { PluginData } from "../../types.js";
import { rule as ruleCamelName } from "./rules/<rule-name>/rule.js";
// ... more rule imports

export const <pluginVarName>: PluginData = {
  name: "<eslint-namespace>",
  packageName: "<npm-package-name>",
  description: "<one-line description>",
  url: "<plugin homepage>",
  npmUrl: "https://www.npmjs.com/package/<npm-package-name>",
  verifiedVersion: "<npm version>",
  rules: {
    [ruleCamelName.name]: ruleCamelName,
    // ... more rules
  },
  configs: {
    recommended: {
      name: "recommended",
      description: "<config description>",
      rules: {
        "<rule-name>": "error",
        // ... only rules that exist in the rules record above
      },
    },
  },
};
```

### Registering in `src/index.ts`

Three additions are required:

```typescript
// 1. Named export (top section)
export { myPlugin } from "./plugins/my-plugin/index.js";

// 2. Import for plugins record (middle section)
import { myPlugin } from "./plugins/my-plugin/index.js";

// 3. Entry in plugins record (bottom section)
export const plugins: Record<string, PluginData> = {
  // ... existing entries
  "my-plugin": myPlugin,  // key = the plugin's `name` field
};
```

The key in the `plugins` record must match the plugin's `name` field (the ESLint namespace prefix).

---

## 5. Data Population Workflow

Follow these steps in order:

### Step 1: Install Plugin

```bash
npm install --save-dev eslint-plugin-<name>
```

For scoped or non-standard packages, adjust accordingly.

### Step 2: Add Plugin Loader

Add an entry to `src/scripts/plugin-loaders.ts`:

```typescript
{
  key: "<plugin-name>",
  loadRules: () =>
    import("eslint-plugin-<name>").then(
      (m) =>
        new Map(
          Object.entries(
            (m.default as { rules: Record<string, { meta?: RuleMeta }> })
              .rules,
          ),
        ),
    ),
},
```

See section 9 for variations on this pattern.

### Step 3: Run Audit

```bash
npm run audit
```

This will show all rules in the plugin as "NEW RULES" with their descriptions. Use this output as the starting point for selecting which rules to catalogue.

### Step 4: Select Rules

Apply the rule selection policy from section 1. Document your selection rationale — total rules available vs. rules catalogued, and why specific rules were excluded.

### Step 5: Create Rule Files

For each selected rule, create `src/plugins/<plugin-name>/rules/<rule-name>/rule.ts`:

- **Syncable fields**: Copy values from the audit output / plugin meta. Use enum-like objects (`eslintTypes`, `sets`) instead of string literals
- **Curated fields**: Assess using the guide in section 3. Use `tags.*` enum objects instead of string literals

### Step 6: Create Plugin Index

Create `src/plugins/<plugin-name>/index.ts` following the template in section 4. Include rules and configs.

### Step 7: Register in `src/index.ts`

Add the three required entries (named export, import, plugins record entry) as described in section 4.

### Step 8: Add Relationships

Check every new rule against all existing rules in the database for potential relationships. See section 7 for details.

### Step 9: Verify

Run the full verification suite:

```bash
npm run build && npm test && npm run lint && npm run audit
```

All four commands must pass. The audit should show your new rules as matched (not drifted).

---

## 6. Documentation Handling

When a plugin lacks `meta.docs.description` or `meta.docs.url`:

### Missing Descriptions

Write descriptions following the verb-phrase pattern used throughout the database:

- **"Disallow..."** for rules that ban something: `"Disallow the use of console"`
- **"Require..."** for rules that mandate something: `"Require the use of === and !=="`
- **"Enforce..."** for rules with configurable style choices: `"Enforce naming conventions for everything across a codebase"`
- **"Prefer..."** for rules suggesting one pattern over another: imperative form, not `"Prefers..."`

### Missing Documentation URLs

- Construct URLs manually based on the plugin's documentation site structure
- Verify that the URL resolves (returns 200) before committing
- Common patterns:
  - `https://<docs-site>/rules/<rule-name>/`
  - `https://github.com/<org>/<repo>/blob/main/docs/rules/<rule-name>.md`

### PR Disclosure

Note in your PR description which descriptions and/or URLs were authored by you vs. taken directly from the plugin's metadata.

---

## 7. Relationships

### When to Add Relationships

Check every new rule for connections to **all existing rules** in the database. A relationship entry should be added when two rules:

- Do the **same thing** in different contexts (`identical`, `semi-identical`)
- Do the **opposite thing** (`opposite`)
- Where one **fully covers** the other's scope (`superset` / `subset`)
- Address the **same concern** in different ways (`related`)

### Relationship Types

| Type | Meaning | Example |
|---|---|---|
| `identical` | Same logic, different plugin (e.g. core vs. TS extension) | `eslint/no-unused-vars` <-> `@typescript-eslint/no-unused-vars` |
| `semi-identical` | Very similar but with minor behavioral differences | *(use when rules are almost but not quite identical)* |
| `opposite` | Rules that push in opposite directions | `unicorn/prefer-ternary` <-> `unicorn/no-nested-ternary` |
| `superset` | First rule's scope fully contains the second rule's scope | `@typescript-eslint/no-explicit-any` -> `@typescript-eslint/no-unsafe-assignment` |
| `subset` | First rule's scope is fully contained by the second rule's scope | *(reverse of superset)* |
| `related` | Rules address the same concern but are not interchangeable | `eslint/no-var` <-> `eslint/prefer-const` |

### Format

```typescript
// src/relationships.ts
{
  type: "related",
  rules: ["<plugin-a>/<rule-a>", "<plugin-b>/<rule-b>"],
  description: "<explain the connection between these rules>",
},
```

### Directionality

- For `identical`, `semi-identical`, `opposite`, and `related`: order does not matter semantically, but conventionally list the more "fundamental" or older rule first.
- For `superset` / `subset`: the **first** rule is the superset/subset. `superset: ["A", "B"]` means A is a superset of B.

### Validation

The data integrity tests enforce that all rule references in relationships point to rules that exist in the `plugins` record. Use the `<plugin-name>/<rule-name>` format (e.g. `eslint/no-console`, `@typescript-eslint/no-explicit-any`).

---

## 8. Testing Requirements

### Data Integrity Tests (Automatic)

No new test files are needed. The existing `src/__tests__/data-integrity.test.ts` automatically validates all plugins in the `plugins` record. It checks:

- All required plugin fields are present and valid
- All rules have valid field types and values
- Rule names match their keys
- Config rule references exist in the plugin's rules record
- Relationships reference existing rules
- No duplicate rule names

Once your plugin is registered in `src/index.ts`, these tests cover it.

### Smoke Tests

For every catalogued rule, commit a test fixture and a corresponding test that verifies the rule fires:

- **Fixture**: A `.js` or `.ts` snippet in the rule's directory that should trigger the rule
- **Test**: Runs ESLint programmatically against the fixture and asserts the rule reports a diagnostic

If the rule is **fixable** (`hasAutoFix: true`), also verify the `--fix` output produces the expected result.

If the rule **has suggestions** (`hasSuggestions: true`), verify the suggestions array is present and non-empty.

These tests run in CI via `npm test`.

### Full CI Checklist

All four commands must pass:

```bash
npm run build     # TypeScript compilation
npm test          # Vitest — data integrity + smoke tests
npm run lint      # ESLint
npm run audit     # Syncable field verification — no drift
```

---

## 9. Audit Integration

### Adding a Plugin Loader to `plugin-loaders.ts`

The audit script needs a loader for each plugin to introspect its rules at runtime.

#### Standard `eslint-plugin-*` Packages

```typescript
{
  key: "<plugin-name>",
  loadRules: () =>
    import("eslint-plugin-<name>").then(
      (m) =>
        new Map(
          Object.entries(
            (m.default as { rules: Record<string, { meta?: RuleMeta }> })
              .rules,
          ),
        ),
    ),
},
```

#### Scoped Packages

Scoped packages may have non-standard export structures. Adapt accordingly:

```typescript
// Example: @typescript-eslint/eslint-plugin
{
  key: "@typescript-eslint",
  loadRules: () =>
    import("@typescript-eslint/eslint-plugin").then((m) => {
      const plugin = (m.default ?? m) as {
        rules: Record<string, { meta?: RuleMeta }>;
      };
      return new Map(Object.entries(plugin.rules));
    }),
},
```

#### ESLint Core (Special Case)

ESLint core rules use a different import path:

```typescript
{
  key: "eslint",
  loadRules: () =>
    import("eslint/use-at-your-own-risk").then(
      (m) => m.builtinRules as Map<string, { meta?: RuleMeta }>,
    ),
},
```

#### Expected Audit Output

After adding the loader and creating the plugin data, running `npm run audit` should show:

- **0 new rules** (or only rules you intentionally excluded — those will show under "NEW RULES")
- **0 removed rules**
- **0 metadata drift**
- **N matched** (where N = number of rules you catalogued)

If there is metadata drift, update your rule files to match the plugin's actual values for syncable fields.

---

## 10. PR Requirements

Every PR adding a new plugin must include:

### Plugin Summary

- Plugin name and npm package name
- Brief description of what the plugin provides
- npm weekly downloads (approximate, for context — not a gate)
- Link to plugin repository

### Pre-Qualification Evidence

- Link to npm page showing recent publish date
- Link to repository showing recent maintainer activity
- Contributor count or org affiliation
- License identifier

### Rule Selection Rationale

- Total rules available in the plugin
- Number of rules catalogued
- Reasons for excluding specific rules or categories of rules

### Subjective Rating Justifications

For any curated field rating that deviates significantly from what the anchor rules would suggest, provide a brief justification. You don't need to justify every rating — only outliers.

### Smoke Test Confirmation

- Plugin version used for testing
- Confirmation that all smoke tests pass

### Audit Output

Paste the full output of `npm run audit` showing the new plugin with all rules matched and no drift.

---

## 11. Review Checklist

Copy this checklist into your PR description for reviewers:

```markdown
### Reviewer Checklist

#### Pre-Qualification
- [ ] Published to npm within last 12 months
- [ ] Maintainer activity within last 6 months
- [ ] At least 2 contributors or under an org
- [ ] OSI-approved license
- [ ] ESLint 9+ flat config support confirmed
- [ ] Does not substantially duplicate existing rules

#### Schema Compliance
- [ ] `PluginData` fields are all present and correctly formatted
- [ ] `name` is the ESLint namespace prefix (not the npm package name)
- [ ] `npmUrl` follows the `https://www.npmjs.com/package/<packageName>` pattern
- [ ] All `RuleData` fields are present with correct types
- [ ] `ConfigData` rule keys all exist in the plugin's `rules` record

#### Syncable Field Accuracy
- [ ] `npm run audit` shows 0 metadata drift for this plugin
- [ ] description, eslintType, isDeprecated, replacedBy, hasAutoFix, hasSuggestions, requiresTypeChecking, belongsToSet, and docs match plugin metadata

#### Curated Field Quality
- [ ] Tags are appropriate per the tag taxonomy tables
- [ ] Simplicity ratings align with anchor rules
- [ ] Usefulness ratings align with anchor rules
- [ ] Consensus ratings align with anchor rules
- [ ] Reliability ratings align with anchor rules
- [ ] Outlier ratings are justified in the PR description
- [ ] `validated` is `true` only if a human has reviewed the tags, rates, and relationships for this rule (otherwise leave `false`)

#### Relationships
- [ ] New rules checked against all existing rules for relationships
- [ ] Relationship types and directionality are correct
- [ ] Relationship descriptions explain the connection clearly

#### Infrastructure
- [ ] Plugin loader added to `src/scripts/plugin-loaders.ts`
- [ ] Plugin registered in `src/index.ts` (named export, import, plugins record)
- [ ] Plugin installed as devDependency in `package.json`

#### Tests & Verification
- [ ] `npm run build` passes
- [ ] `npm test` passes (data integrity + smoke tests)
- [ ] `npm run lint` passes
- [ ] `npm run audit` passes (exit code 0, or only expected uncatalogued rules)
- [ ] Smoke tests cover all catalogued rules
```
