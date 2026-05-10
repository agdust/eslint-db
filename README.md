# eslint-db

A comprehensive, typed, machine-readable database of ESLint rules across 15 major plugins. Provides structured metadata, cross-plugin relationships, and curated assessments for building, maintaining, and querying ESLint configurations.

## Install

```bash
npm install eslint-db
```

Requires Node.js >= 18. ESM only.

## Quick start

```typescript
import { plugins, eslint, typescriptEslint, relationships } from "eslint-db";

// Browse all plugins
for (const [name, plugin] of Object.entries(plugins)) {
  console.log(`${name}: ${Object.keys(plugin.rules).length} rules`);
}

// Look up a specific rule
const rule = eslint.rules["no-unused-vars"];
console.log(rule.description);   // "Disallow unused variables"
console.log(rule.hasAutoFix);    // false
console.log(rule.belongsToSet);  // "recommended"

// Find cross-plugin relationships
for (const rel of relationships) {
  if (rel.rules.includes("eslint/no-unused-vars")) {
    console.log(`${rel.type}: ${rel.rules.join(" <-> ")}`);
    // "identical: eslint/no-unused-vars <-> @typescript-eslint/no-unused-vars"
  }
}
```

## Plugins

| Plugin | Package | Version | Rules |
|--------|---------|---------|------:|
| eslint | `eslint` | 9.39.4 | 292 |
| @typescript-eslint | `typescript-eslint` | 8.58.2 | 134 |
| unicorn | `eslint-plugin-unicorn` | 64.0.0 | 149 |
| import-x | `eslint-plugin-import-x` | 4.16.2 | 47 |
| react-hooks | `eslint-plugin-react-hooks` | 7.0.1 | 29 |
| react | `eslint-plugin-react` | 7.37.5 | 103 |
| jsx-a11y | `eslint-plugin-jsx-a11y` | 6.10.2 | 39 |
| n | `eslint-plugin-n` | 17.24.0 | 43 |
| promise | `eslint-plugin-promise` | 7.2.1 | 17 |
| jest | `eslint-plugin-jest` | 29.15.2 | 71 |
| vitest | `@vitest/eslint-plugin` | 1.6.15 | 82 |
| vue | `eslint-plugin-vue` | 10.8.0 | 250 |
| @stylistic | `@stylistic/eslint-plugin` | 5.10.0 | 97 |
| regexp | `eslint-plugin-regexp` | 3.1.0 | 82 |
| security | `eslint-plugin-security` | 4.0.0 | 14 |
| **Total** | | | **1,449** |

## API

### Exports

```typescript
// Plugin data (one per plugin)
import { eslint } from "eslint-db";
import { typescriptEslint } from "eslint-db";
import { unicorn } from "eslint-db";
import { importX } from "eslint-db";
import { reactHooks } from "eslint-db";
import { react } from "eslint-db";
import { jsxA11y } from "eslint-db";
import { n } from "eslint-db";
import { promise } from "eslint-db";
import { jest } from "eslint-db";
import { vitest } from "eslint-db";
import { vue } from "eslint-db";
import { stylistic } from "eslint-db";
import { regexp } from "eslint-db";
import { security } from "eslint-db";

// All plugins as a record (keyed by ESLint namespace)
import { plugins } from "eslint-db";

// Cross-plugin relationships
import { relationships } from "eslint-db";

// Enum-like objects (prevent typos in comparisons)
import { tags, sets, eslintTypes, relationshipTypes } from "eslint-db";

// Types
import type {
  RuleData,
  PluginData,
  ConfigData,
  RuleRelationship,
  RuleTag,
  RuleSet,
  EslintType,
  RelationshipType,
  Rating,
  RuleRates,
  RuleSeverity,
} from "eslint-db";
```

### `PluginData`

```typescript
interface PluginData {
  name: string;            // ESLint namespace prefix (e.g. "unicorn")
  packageName: string;     // npm package name (e.g. "eslint-plugin-unicorn")
  description: string;
  url: string;             // Repository / docs URL
  npmUrl: string;          // npm package page
  verifiedVersion: string; // Plugin version this data was verified against
  rules: Record<string, RuleData>;
  configs: Record<string, ConfigData>;
}
```

### `RuleData`

Each rule has two categories of fields:

**Syncable fields** are auto-verified against installed plugins via `npm run audit`:

```typescript
interface RuleData {
  name: string;                       // Rule name without plugin prefix
  description: string;                // From plugin meta
  eslintType: EslintType;             // "problem" | "suggestion" | "layout"
  isDeprecated: boolean;
  replacedBy: string[];
  hasAutoFix: boolean;
  hasSuggestions: boolean;
  requiresTypeChecking: boolean;
  belongsToSet: RuleSet | null;       // "recommended" | "strict" | "stylistic" | null
  docs: string;                       // Documentation URL
```

**Curatorial gate** — every rule carries a single boolean that tells consumers whether the curated fields below have been human-reviewed:

```typescript
  validated: boolean;                 // Default false. Hide curated info if false.
```

When `validated` is `false`, consumers (UIs, configurators, AI agents) should treat `tags`, `rates`, and any `RuleRelationship` involving the rule as not-yet-trusted and avoid surfacing them to end users. New scaffolds and any LLM-generated content default to `false` until a human flips it to `true`.

**Curated fields** require human judgment and are nullable until assessed:

```typescript
  tags: RuleTag[];                    // Multi-dimensional classification
  rates: {
    simplicity: Rating | null;     // 1 (heavy heuristics / cross-file) to 5 (single AST pattern)
    usefulness: Rating | null;     // 1 (formatting nitpick) to 5 (catches crashing bugs)
    consensus: Rating | null;      // 1 (perennial argument) to 5 (no one disputes it)
    reliability: Rating | null;    // 1 (frequent false positives) to 5 (always right)
  };
}
```

### `RuleRelationship`

```typescript
interface RuleRelationship {
  type: RelationshipType;     // "identical" | "semi-identical" | "opposite" |
                              // "superset" | "subset" | "related" |
                              // "conflict" | "replacement"
  rules: [string, string];   // ["plugin/rule", "plugin/rule"]
  description: string;
}
```

### Tags

Tags use a `group:value` prefix system across three dimensions:

| Group | Values |
|-------|--------|
| `category:` | `error`, `bug-prevention`, `best-practice`, `style`, `convention`, `performance`, `security`, `a11y` |
| `scope:` | `typescript`, `react`, `vue`, `svelte`, `astro`, `node`, `browser` |
| `feature:` | `variable`, `import`, `async`, `regex`, `type`, `dom`, `testing`, `class`, `function`, `module`, `array`, `object`, `string`, `number`, `error-handling` |

Use the `tags` enum object for type-safe access:

```typescript
import { tags } from "eslint-db";

tags.category.error       // "category:error"
tags.scope.typescript     // "scope:typescript"
tags.feature.async        // "feature:async"
```

## Examples

### Find all rules with auto-fix

```typescript
import { plugins } from "eslint-db";

for (const [pluginName, plugin] of Object.entries(plugins)) {
  for (const rule of Object.values(plugin.rules)) {
    if (rule.hasAutoFix) {
      console.log(`${pluginName}/${rule.name}`);
    }
  }
}
```

### Find deprecated rules and their replacements

```typescript
import { plugins } from "eslint-db";

for (const [pluginName, plugin] of Object.entries(plugins)) {
  for (const rule of Object.values(plugin.rules)) {
    if (rule.isDeprecated && rule.replacedBy.length > 0) {
      console.log(`${pluginName}/${rule.name} -> ${rule.replacedBy.join(", ")}`);
    }
  }
}
```

### Query rules by tag

```typescript
import { plugins, tags } from "eslint-db";

const asyncRules = [];
for (const [pluginName, plugin] of Object.entries(plugins)) {
  for (const rule of Object.values(plugin.rules)) {
    if (rule.tags.includes(tags.feature.async)) {
      asyncRules.push({ plugin: pluginName, rule: rule.name });
    }
  }
}
```

### Find all relationships for a rule

```typescript
import { relationships } from "eslint-db";

const ruleId = "eslint/no-unused-vars";
const related = relationships.filter((r) => r.rules.includes(ruleId));
for (const rel of related) {
  const other = rel.rules.find((r) => r !== ruleId);
  console.log(`${rel.type}: ${other} - ${rel.description}`);
}
```

### Get rules in the recommended config set

```typescript
import { plugins } from "eslint-db";

for (const [pluginName, plugin] of Object.entries(plugins)) {
  for (const rule of Object.values(plugin.rules)) {
    if (rule.belongsToSet === "recommended") {
      console.log(`${pluginName}/${rule.name}`);
    }
  }
}
```

## Data freshness

Each plugin records a `verifiedVersion` — the npm version the data was last verified against. The `npm run audit` script compares the database against installed plugins and reports any drift in syncable fields.

## Versioning

- **Minor** releases: new rules, new plugins, updated metadata
- **Major** releases: schema changes (new/removed fields, type changes)

## License

MIT
