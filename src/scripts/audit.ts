import type { RuleData, FixableBy } from "../types.js";
import { plugins } from "../index.js";
import type { RuleMeta } from "./plugin-loaders.js";
import { pluginLoaders } from "./plugin-loaders.js";

// ---------------------------------------------------------------------------
// Metadata normalization
// ---------------------------------------------------------------------------

// Fields that can be compared automatically between the plugin and the db.
type SyncableFields = Pick<
  RuleData,
  | "type"
  | "description"
  | "deprecated"
  | "replacedBy"
  | "fixable"
  | "hasSuggestions"
  | "requiresTypeChecking"
  | "recommended"
  | "docs"
>;

function normalizeRecommended(
  raw: unknown,
): boolean | "strict" | "stylistic" {
  if (raw === true || raw === "recommended") return true;
  if (raw === "strict") return "strict";
  if (raw === "stylistic") return "stylistic";
  if (typeof raw === "object" && raw !== null && "recommended" in raw) {
    return !!(raw as { recommended?: boolean }).recommended;
  }
  return false;
}

function extractReplacedBy(meta: RuleMeta): string[] {
  // ESLint 9 rich deprecation object
  if (
    typeof meta.deprecated === "object" &&
    meta.deprecated !== null &&
    Array.isArray(meta.deprecated.replacedBy)
  ) {
    return meta.deprecated.replacedBy
      .map((entry) => entry.rule?.name)
      .filter((n): n is string => typeof n === "string");
  }
  // Legacy string array
  if (Array.isArray(meta.replacedBy)) {
    return meta.replacedBy;
  }
  return [];
}

function normalize(meta: RuleMeta): SyncableFields {
  return {
    type: (meta.type as RuleData["type"]) ?? "suggestion",
    description: meta.docs?.description ?? "",
    deprecated: typeof meta.deprecated === "object" ? true : !!meta.deprecated,
    replacedBy: extractReplacedBy(meta),
    fixable: (meta.fixable as FixableBy) ?? null,
    hasSuggestions: !!meta.hasSuggestions,
    requiresTypeChecking: !!meta.docs?.requiresTypeChecking,
    recommended: normalizeRecommended(meta.docs?.recommended),
    docs: meta.docs?.url ?? "",
  };
}

// ---------------------------------------------------------------------------
// Diff logic
// ---------------------------------------------------------------------------

interface FieldDiff {
  field: string;
  db: unknown;
  plugin: unknown;
}

interface RuleDiff {
  name: string;
  diffs: FieldDiff[];
}

interface PluginAudit {
  key: string;
  pluginCount: number;
  dbCount: number;
  newRules: { name: string; description: string }[];
  removedRules: string[];
  drifted: RuleDiff[];
  matched: number;
}

const SYNCABLE_KEYS: (keyof SyncableFields)[] = [
  "type",
  "description",
  "deprecated",
  "replacedBy",
  "fixable",
  "hasSuggestions",
  "requiresTypeChecking",
  "recommended",
  "docs",
];

function valuesEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }
  return false;
}

function diffRule(dbRule: RuleData, pluginFields: SyncableFields): FieldDiff[] {
  const diffs: FieldDiff[] = [];
  for (const key of SYNCABLE_KEYS) {
    const dbVal = dbRule[key];
    const pluginVal = pluginFields[key];
    if (!valuesEqual(dbVal, pluginVal)) {
      diffs.push({ field: key, db: dbVal, plugin: pluginVal });
    }
  }
  return diffs;
}

// ---------------------------------------------------------------------------
// Report output
// ---------------------------------------------------------------------------

function printReport(audits: PluginAudit[]): void {
  console.log("\n=== ESLint DB Audit Report ===\n");

  for (const audit of audits) {
    console.log(
      `--- ${audit.key} (${audit.pluginCount} in plugin, ${audit.dbCount} in db) ---\n`,
    );

    if (audit.newRules.length > 0) {
      console.log(`  NEW RULES (${audit.newRules.length}):`);
      for (const rule of audit.newRules) {
        const desc = rule.description
          ? `  ${rule.description}`
          : "";
        console.log(`    ${rule.name.padEnd(40)}${desc}`);
      }
      console.log();
    }

    if (audit.removedRules.length > 0) {
      console.log(`  REMOVED RULES (${audit.removedRules.length}):`);
      for (const name of audit.removedRules) {
        console.log(`    ${name}`);
      }
      console.log();
    }

    if (audit.drifted.length > 0) {
      console.log(`  METADATA DRIFT (${audit.drifted.length}):`);
      for (const rule of audit.drifted) {
        console.log(`    ${rule.name}:`);
        for (const d of rule.diffs) {
          const dbStr = JSON.stringify(d.db);
          const pluginStr = JSON.stringify(d.plugin);
          console.log(`      ${d.field}: db=${dbStr} -> plugin=${pluginStr}`);
        }
      }
      console.log();
    }

    if (
      audit.newRules.length === 0 &&
      audit.removedRules.length === 0 &&
      audit.drifted.length === 0
    ) {
      console.log("  All rules matched.\n");
    }
  }

  // Summary
  console.log("--- Summary ---");
  for (const audit of audits) {
    const parts = [
      `${audit.newRules.length} new`,
      `${audit.removedRules.length} removed`,
      `${audit.drifted.length} drifted`,
      `${audit.matched} matched`,
    ];
    console.log(`  ${audit.key.padEnd(25)} ${parts.join(", ")}`);
  }
  console.log();
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  const audits: PluginAudit[] = [];

  for (const loader of pluginLoaders) {
    let pluginRules: Map<string, { meta?: RuleMeta }>;
    try {
      pluginRules = await loader.loadRules();
    } catch (err) {
      console.warn(
        `WARNING: Could not load plugin "${loader.key}": ${err instanceof Error ? err.message : err}`,
      );
      console.warn("  Skipping this plugin.\n");
      continue;
    }

    const dbPlugin = plugins[loader.key];
    const dbRules = dbPlugin?.rules ?? {};

    const pluginNames = new Set(pluginRules.keys());
    const dbNames = new Set(Object.keys(dbRules));

    const newRules: PluginAudit["newRules"] = [];
    const removedRules: string[] = [];
    const drifted: RuleDiff[] = [];
    let matched = 0;

    // New rules: in plugin but not in db
    for (const name of [...pluginNames].sort()) {
      if (!dbNames.has(name)) {
        const meta = pluginRules.get(name)?.meta;
        newRules.push({
          name,
          description: meta?.docs?.description ?? "",
        });
      }
    }

    // Removed rules: in db but not in plugin
    for (const name of [...dbNames].sort()) {
      if (!pluginNames.has(name)) {
        removedRules.push(name);
      }
    }

    // Metadata drift: rules in both
    for (const name of [...dbNames].sort()) {
      if (!pluginNames.has(name)) continue;
      const meta = pluginRules.get(name)?.meta;
      if (!meta) continue;
      const normalized = normalize(meta);
      const diffs = diffRule(dbRules[name], normalized);
      if (diffs.length > 0) {
        drifted.push({ name, diffs });
      } else {
        matched++;
      }
    }

    audits.push({
      key: loader.key,
      pluginCount: pluginNames.size,
      dbCount: dbNames.size,
      newRules,
      removedRules,
      drifted,
      matched,
    });
  }

  printReport(audits);

  const hasDifferences = audits.some(
    (a) =>
      a.newRules.length > 0 ||
      a.removedRules.length > 0 ||
      a.drifted.length > 0,
  );

  process.exit(hasDifferences ? 1 : 0);
}

main();
