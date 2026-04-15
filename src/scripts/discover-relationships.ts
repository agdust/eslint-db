import type { RuleData } from "../types.js";
import { plugins } from "../index.js";
import { relationships } from "../relationships.js";

// ---------------------------------------------------------------------------
// Argument parsing
// ---------------------------------------------------------------------------

const args = process.argv.slice(2);

let targetRule: string | undefined;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--rule" && args[i + 1]) {
    targetRule = args[i + 1];
    break;
  }
  if (!args[i].startsWith("-")) {
    targetRule = args[i];
    break;
  }
}

// ---------------------------------------------------------------------------
// Build a flat index of all rules: "plugin/rule-name" → RuleData
// ---------------------------------------------------------------------------

const allRules = new Map<string, RuleData>();
for (const [pluginKey, pluginData] of Object.entries(plugins)) {
  for (const [ruleName, ruleData] of Object.entries(pluginData.rules)) {
    allRules.set(`${pluginKey}/${ruleName}`, ruleData);
  }
}

// Index existing relationships for quick lookup
const existingPairs = new Set<string>();
for (const rel of relationships) {
  existingPairs.add(pairKey(rel.rules[0], rel.rules[1]));
}

function pairKey(a: string, b: string): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

// ---------------------------------------------------------------------------
// Heuristics
// ---------------------------------------------------------------------------

interface Suggestion {
  type: string;
  rules: [string, string];
  reason: string;
}

/** Heuristic 1: Same rule name across different plugins → likely identical */
function findNameMatches(qualifiedName: string): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const [pluginKey, ruleName] = splitQualified(qualifiedName);

  for (const otherQualified of allRules.keys()) {
    const [otherPlugin, otherName] = splitQualified(otherQualified);
    if (otherPlugin === pluginKey) continue;
    if (otherName === ruleName) {
      suggestions.push({
        type: "identical",
        rules: [qualifiedName, otherQualified],
        reason: `Same rule name "${ruleName}" in both ${pluginKey} and ${otherPlugin}`,
      });
    }
  }

  return suggestions;
}

/** Heuristic 2: Description similarity → likely related */
function findDescriptionMatches(qualifiedName: string): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const rule = allRules.get(qualifiedName);
  if (!rule || !rule.description) return suggestions;

  const targetWords = descriptionWords(rule.description);
  if (targetWords.size < 2) return suggestions;

  for (const [otherQualified, otherRule] of allRules) {
    if (otherQualified === qualifiedName) continue;
    if (!otherRule.description) continue;

    const otherWords = descriptionWords(otherRule.description);
    const overlap = intersection(targetWords, otherWords);
    const smaller = Math.min(targetWords.size, otherWords.size);

    // Require at least 3 shared meaningful words and >50% overlap with the smaller set
    if (overlap >= 3 && overlap / smaller > 0.5) {
      suggestions.push({
        type: "related",
        rules: [qualifiedName, otherQualified],
        reason: `Description similarity (${overlap} shared words): "${truncate(rule.description, 60)}" ↔ "${truncate(otherRule.description, 60)}"`,
      });
    }
  }

  return suggestions;
}

/** Heuristic 3: Deprecated replacedBy chains → replacement relationship */
function findReplacementChains(qualifiedName: string): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const [pluginKey] = splitQualified(qualifiedName);
  const rule = allRules.get(qualifiedName);
  if (!rule) return suggestions;

  if (rule.replacedBy.length > 0) {
    for (const replacement of rule.replacedBy) {
      // replacedBy may be unqualified (same plugin) or qualified (cross-plugin)
      const resolved = resolveRuleName(replacement, pluginKey);
      if (resolved && resolved !== qualifiedName) {
        suggestions.push({
          type: "replacement",
          rules: [qualifiedName, resolved],
          reason: `"${qualifiedName}" is deprecated, replaced by "${resolved}"`,
        });
      }
    }
  }

  // Also check if any other rule lists this rule as its replacement
  for (const [otherQualified, otherRule] of allRules) {
    if (otherQualified === qualifiedName) continue;
    if (!otherRule.replacedBy.length) continue;
    const [otherPlugin] = splitQualified(otherQualified);
    for (const replacement of otherRule.replacedBy) {
      const resolved = resolveRuleName(replacement, otherPlugin);
      if (resolved === qualifiedName) {
        suggestions.push({
          type: "replacement",
          rules: [otherQualified, qualifiedName],
          reason: `"${otherQualified}" is deprecated, replaced by "${qualifiedName}"`,
        });
      }
    }
  }

  return suggestions;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function splitQualified(name: string): [string, string] {
  // Handle scoped plugins like "@typescript-eslint/rule-name"
  if (name.startsWith("@")) {
    const idx = name.indexOf("/", name.indexOf("/") + 1);
    return [name.slice(0, idx), name.slice(idx + 1)];
  }
  const idx = name.indexOf("/");
  return [name.slice(0, idx), name.slice(idx + 1)];
}

/** Resolve a potentially unqualified rule name to a qualified one */
function resolveRuleName(
  name: string,
  defaultPlugin: string,
): string | undefined {
  // Already qualified (contains a slash, or starts with @)
  if (name.includes("/")) {
    return allRules.has(name) ? name : undefined;
  }
  // Try same plugin first
  const samePlugin = `${defaultPlugin}/${name}`;
  if (allRules.has(samePlugin)) return samePlugin;
  // Try all plugins
  for (const qualified of allRules.keys()) {
    const [, ruleName] = splitQualified(qualified);
    if (ruleName === name) return qualified;
  }
  return undefined;
}

const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "of", "to", "in", "for", "is",
  "are", "be", "with", "that", "this", "it", "not", "on", "from",
  "by", "as", "at", "but", "if", "no", "do", "use", "when",
  // ESLint-description-common words that cause false positives
  "require", "disallow", "enforce", "consistent", "style",
  "statements", "expressions", "allow", "specified", "certain",
]);

function descriptionWords(desc: string): Set<string> {
  return new Set(
    desc
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP_WORDS.has(w)),
  );
}

function intersection(a: Set<string>, b: Set<string>): number {
  let count = 0;
  for (const w of a) {
    if (b.has(w)) count++;
  }
  return count;
}

function truncate(s: string, len: number): string {
  return s.length > len ? s.slice(0, len - 1) + "…" : s;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function discoverForRule(qualifiedName: string): void {
  if (!allRules.has(qualifiedName)) {
    console.error(`Unknown rule: ${qualifiedName}`);
    console.error(
      `Format: <plugin>/<rule-name> (e.g. eslint/no-console, @typescript-eslint/no-unused-vars)`,
    );
    process.exit(1);
  }

  const suggestions: Suggestion[] = [
    ...findReplacementChains(qualifiedName),
    ...findNameMatches(qualifiedName),
    ...findDescriptionMatches(qualifiedName),
  ];

  // Deduplicate by pair key and filter out already-existing relationships
  const seen = new Set<string>();
  const novel: Suggestion[] = [];
  for (const s of suggestions) {
    const pk = pairKey(s.rules[0], s.rules[1]);
    if (seen.has(pk)) continue;
    seen.add(pk);
    if (existingPairs.has(pk)) continue;
    novel.push(s);
  }

  console.log(`\n=== Relationship suggestions for "${qualifiedName}" ===\n`);

  if (novel.length === 0) {
    console.log("  No new relationships discovered.\n");
    return;
  }

  for (const s of novel) {
    console.log(`  [${s.type}] ${s.rules[0]}  ↔  ${s.rules[1]}`);
    console.log(`    ${s.reason}`);
    console.log();
  }

  console.log(`${novel.length} suggestion(s) for human review.\n`);
}

function discoverAll(): void {
  const allSuggestions: Suggestion[] = [];
  const seen = new Set<string>();

  for (const qualifiedName of allRules.keys()) {
    const suggestions = [
      ...findReplacementChains(qualifiedName),
      ...findNameMatches(qualifiedName),
      ...findDescriptionMatches(qualifiedName),
    ];
    for (const s of suggestions) {
      const pk = pairKey(s.rules[0], s.rules[1]);
      if (seen.has(pk)) continue;
      seen.add(pk);
      if (existingPairs.has(pk)) continue;
      allSuggestions.push(s);
    }
  }

  console.log(`\n=== Relationship Discovery (all rules) ===\n`);

  if (allSuggestions.length === 0) {
    console.log("  No new relationships discovered.\n");
    return;
  }

  // Group by type
  const byType = new Map<string, Suggestion[]>();
  for (const s of allSuggestions) {
    const list = byType.get(s.type) ?? [];
    list.push(s);
    byType.set(s.type, list);
  }

  for (const [type, suggestions] of [...byType.entries()].sort()) {
    console.log(`--- ${type} (${suggestions.length}) ---\n`);
    for (const s of suggestions) {
      console.log(`  ${s.rules[0]}  ↔  ${s.rules[1]}`);
      console.log(`    ${s.reason}`);
      console.log();
    }
  }

  console.log(`${allSuggestions.length} total suggestion(s) for human review.\n`);
}

if (targetRule) {
  discoverForRule(targetRule);
} else {
  discoverAll();
}
