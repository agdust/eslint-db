# AI Agent Integration Guide

This guide explains how AI agents (LLMs, coding assistants, config generators) can use `eslint-db` to build, maintain, and reason about ESLint configurations.

## Why use eslint-db?

ESLint plugin documentation is scattered across dozens of repositories with inconsistent formats. `eslint-db` provides a single, typed, machine-readable source with:

- Structured metadata for every rule across 15 plugins (1,449 rules)
- Cross-plugin relationships (identical rules, supersets, conflicts)
- Classification tags for filtering by category, scope, and feature area
- Curated ratings for simplicity, usefulness, consensus, and reliability

## Loading the database

```typescript
import { plugins, relationships, tags, eslintTypes } from "eslint-db";
```

The `plugins` record is keyed by ESLint namespace (the prefix used in config files):

```typescript
plugins["eslint"]              // ESLint core rules
plugins["@typescript-eslint"]  // typescript-eslint rules
plugins["unicorn"]             // eslint-plugin-unicorn rules
// etc.
```

## Common agent tasks

### 1. Generate an ESLint config for a project

Given a project's tech stack (e.g. TypeScript + React + Node), an agent can:

```typescript
import { plugins, tags } from "eslint-db";

// 1. Identify relevant plugins based on the tech stack
const relevantPlugins = ["eslint", "@typescript-eslint", "react", "react-hooks"];

// 2. For each plugin, find rules in the recommended set
for (const key of relevantPlugins) {
  const plugin = plugins[key];
  for (const rule of Object.values(plugin.rules)) {
    if (rule.belongsToSet === "recommended" && !rule.isDeprecated) {
      // Include this rule in the generated config
    }
  }
}

// 3. Check for conflicts between selected rules
import { relationships } from "eslint-db";
const selectedRules = new Set(/* collected rule IDs */);
for (const rel of relationships) {
  if (rel.type === "conflict" || rel.type === "identical") {
    const [a, b] = rel.rules;
    if (selectedRules.has(a) && selectedRules.has(b)) {
      // Handle conflict: disable one, prefer the more specific variant
    }
  }
}
```

### 2. Handle duplicate/overlapping rules

When a project uses both ESLint core and typescript-eslint, many rules overlap. Use relationships to resolve this:

```typescript
import { relationships } from "eslint-db";

// Find all identical rule pairs
const identicalPairs = relationships.filter((r) => r.type === "identical");

// For each pair, disable the base rule and enable the extension
for (const pair of identicalPairs) {
  const [base, extension] = pair.rules;
  // Convention: base rule listed first, extension second
  // Disable: base (e.g. "eslint/no-unused-vars")
  // Enable: extension (e.g. "@typescript-eslint/no-unused-vars")
}
```

### 3. Suggest rules based on project characteristics

```typescript
import { plugins, tags } from "eslint-db";

function suggestRules(options: {
  hasTypeScript: boolean;
  hasReact: boolean;
  hasTests: "jest" | "vitest" | null;
  isNode: boolean;
  strictness: "minimal" | "recommended" | "strict";
}) {
  const suggestions = [];

  for (const [pluginName, plugin] of Object.entries(plugins)) {
    for (const rule of Object.values(plugin.rules)) {
      if (rule.isDeprecated) continue;

      // Filter by strictness level
      if (options.strictness === "minimal" && rule.belongsToSet !== "recommended") continue;

      // Filter by scope tags
      if (rule.tags.includes(tags.scope.typescript) && !options.hasTypeScript) continue;
      if (rule.tags.includes(tags.scope.react) && !options.hasReact) continue;
      if (rule.tags.includes(tags.scope.node) && !options.isNode) continue;

      suggestions.push({ plugin: pluginName, rule });
    }
  }

  return suggestions;
}
```

### 4. Explain a rule to a user

```typescript
import { plugins, relationships } from "eslint-db";

function explainRule(pluginName: string, ruleName: string) {
  const plugin = plugins[pluginName];
  const rule = plugin?.rules[ruleName];
  if (!rule) return null;

  const ruleId = `${pluginName}/${ruleName}`;

  // Find related rules
  const related = relationships.filter((r) => r.rules.includes(ruleId));

  return {
    name: rule.name,
    description: rule.description,
    docs: rule.docs,
    type: rule.eslintType,
    hasAutoFix: rule.hasAutoFix,
    hasSuggestions: rule.hasSuggestions,
    isDeprecated: rule.isDeprecated,
    replacedBy: rule.replacedBy,
    tags: rule.tags,
    rates: rule.rates,
    relationships: related.map((r) => ({
      type: r.type,
      otherRule: r.rules.find((id) => id !== ruleId),
      description: r.description,
    })),
  };
}
```

### 5. Migrate between rule versions

When a rule is deprecated, find its replacement:

```typescript
import { plugins, relationships } from "eslint-db";

function findReplacement(pluginName: string, ruleName: string) {
  const rule = plugins[pluginName]?.rules[ruleName];
  if (!rule?.isDeprecated) return null;

  // Check replacedBy field first (most reliable)
  if (rule.replacedBy.length > 0) {
    return rule.replacedBy;
  }

  // Fall back to relationship graph
  const ruleId = `${pluginName}/${ruleName}`;
  const replacements = relationships.filter(
    (r) => r.type === "replacement" && r.rules.includes(ruleId),
  );

  return replacements.map((r) => r.rules.find((id) => id !== ruleId));
}
```

## Data model reference

### Rule fields for config generation

| Field | Use for |
|-------|---------|
| `belongsToSet` | Determining default severity (`"recommended"` = error, null = off) |
| `isDeprecated` | Filtering out deprecated rules |
| `hasAutoFix` | Telling users which rules can be auto-fixed |
| `requiresTypeChecking` | Determining if `parserOptions.project` is needed |
| `eslintType` | Grouping rules by purpose (problem detection vs. suggestions vs. layout) |

### Tags for filtering

| Tag group | Use for |
|-----------|---------|
| `category:*` | Filtering by what the rule does (error prevention, style, security) |
| `scope:*` | Filtering by tech stack (TypeScript, React, Vue, Node) |
| `feature:*` | Filtering by code area (imports, async, regex, testing) |

### Ratings for prioritization

All ratings follow "higher = better".

| Rating | Use for |
|--------|---------|
| `usefulness` | Prioritizing which rules to enable first (5 = catches crashing bugs) |
| `consensus` | Deciding between `"error"` vs. `"warn"` severity (5 = no one disputes it) |
| `simplicity` | Estimating configuration effort and reasoning cost (5 = single AST check) |
| `reliability` | Deciding how much to trust the rule's signal (5 = always right, no false positives) |

## Best practices for agents

1. **Always check `validated`** before relying on a rule's curated fields. When `validated` is `false`, treat `tags`, `rates`, and any `RuleRelationship` involving the rule as untrusted — they may have been auto-generated and not yet reviewed. Syncable fields (`description`, `eslintType`, `isDeprecated`, `replacedBy`, `hasAutoFix`, `hasSuggestions`, `requiresTypeChecking`, `belongsToSet`, `docs`) come from plugin metadata and are reliable regardless of `validated`.

2. **Always check `isDeprecated`** before suggesting a rule. Deprecated rules should be excluded from new configs.

3. **Use relationships to avoid conflicts.** When two `identical` rules are both available, prefer the more specific variant (e.g. the TypeScript-aware version over the base ESLint version). Note that relationships involving an unvalidated rule should be ignored until both sides are validated.

4. **Respect `requiresTypeChecking`.** Rules that require type checking need `parserOptions.project` configured. Group these separately and warn users about the performance cost.

5. **Use `belongsToSet` as a starting point.** Rules in the `"recommended"` set are safe defaults. Rules outside any set need more careful consideration.

6. **Link to `docs` for human review.** Always provide the documentation URL so users can review rule details before enabling.

7. **Check `verifiedVersion`** on the plugin to ensure your recommendations match the user's installed version.
