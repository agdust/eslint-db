import fs from "node:fs";
import path from "node:path";
import type { RuleData } from "../types.js";
import { plugins } from "../index.js";
import type { RuleMeta } from "./plugin-loaders.js";
import { pluginLoaders } from "./plugin-loaders.js";
import { normalize, type SyncableFields } from "./normalize.js";

// ---------------------------------------------------------------------------
// Argument parsing
// ---------------------------------------------------------------------------

const args = new Set(process.argv.slice(2));
const fixMode = args.has("--fix");
const jsonMode = args.has("--json");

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
  fixed: number;
}

const SYNCABLE_KEYS: (keyof SyncableFields)[] = [
  "eslintType",
  "description",
  "isDeprecated",
  "replacedBy",
  "hasAutoFix",
  "hasSuggestions",
  "requiresTypeChecking",
  "belongsToSet",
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
// Fix logic
// ---------------------------------------------------------------------------

/** "@typescript-eslint" → "typescript-eslint", "eslint" → "eslint" */
function pluginDirName(key: string): string {
  return key.replace(/^@/, "");
}

/** Serialize a syncable field value as it should appear in rule.ts source code. */
function fieldToSource(field: string, value: unknown): string {
  switch (field) {
    case "eslintType":
      return `eslintTypes.${value}`;
    case "belongsToSet":
      return value === null ? "null" : `sets.${value}`;
    case "description":
    case "docs":
      return JSON.stringify(value);
    case "replacedBy":
      if (Array.isArray(value) && value.length === 0) return "[]";
      return `[${(value as string[]).map((r) => JSON.stringify(r)).join(", ")}]`;
    default:
      // booleans: isDeprecated, hasAutoFix, hasSuggestions, requiresTypeChecking
      return String(value);
  }
}

function fixRuleFile(filePath: string, diffs: FieldDiff[]): boolean {
  if (!fs.existsSync(filePath)) return false;

  let content = fs.readFileSync(filePath, "utf-8");

  for (const diff of diffs) {
    const sourceValue = fieldToSource(diff.field, diff.plugin);
    // Match the field line: `  fieldName: <value>,`
    // The value can span simple expressions like `eslintTypes.problem`, `sets.recommended`,
    // `"some string"`, `true`, `false`, `null`, `[]`, or `["a", "b"]`.
    const fieldRegex = new RegExp(
      `^(\\s+${diff.field}:\\s*)(.+?)(,\\s*)$`,
      "m",
    );
    const match = content.match(fieldRegex);
    if (match) {
      content = content.replace(fieldRegex, `$1${sourceValue}$3`);
    }
  }

  // Handle `sets` import: ensure it's present if belongsToSet is non-null,
  // or absent if belongsToSet is null.
  const belongsToSetDiff = diffs.find((d) => d.field === "belongsToSet");
  if (belongsToSetDiff) {
    const needsSets = belongsToSetDiff.plugin !== null;
    const hasSetsImport = /\bsets\b/.test(
      (content.match(/^import \{[^}]+\} from ".*types\.js";$/m) ?? [""])[0],
    );

    if (needsSets && !hasSetsImport) {
      // Add `sets` to the value import line
      content = content.replace(
        /^(import \{)(.*?)(\} from ".*types\.js";)$/m,
        (_, prefix: string, middle: string, suffix: string) => {
          const imports = middle
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          imports.push("sets");
          imports.sort();
          return `${prefix} ${imports.join(", ")} ${suffix}`;
        },
      );
    } else if (!needsSets && hasSetsImport) {
      // Remove `sets` from the value import line
      content = content.replace(
        /^(import \{)(.*?)(\} from ".*types\.js";)$/m,
        (_, prefix: string, middle: string, suffix: string) => {
          const imports = middle
            .split(",")
            .map((s) => s.trim())
            .filter((s) => s !== "sets");
          return `${prefix} ${imports.join(", ")} ${suffix}`;
        },
      );
    }
  }

  fs.writeFileSync(filePath, content);
  return true;
}

function fixDriftedRules(
  pluginKey: string,
  driftedRules: RuleDiff[],
): number {
  const dirName = pluginDirName(pluginKey);
  let fixed = 0;

  for (const rule of driftedRules) {
    const filePath = path.resolve(
      "src/plugins",
      dirName,
      "rules",
      rule.name,
      "rule.ts",
    );
    if (fixRuleFile(filePath, rule.diffs)) {
      fixed++;
    }
  }

  return fixed;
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
      const label = audit.fixed > 0
        ? `METADATA DRIFT (${audit.drifted.length}, fixed ${audit.fixed})`
        : `METADATA DRIFT (${audit.drifted.length})`;
      console.log(`  ${label}:`);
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
    if (audit.fixed > 0) parts.push(`${audit.fixed} fixed`);
    console.log(`  ${audit.key.padEnd(25)} ${parts.join(", ")}`);
  }
  console.log();
}

function printJsonReport(audits: PluginAudit[]): void {
  console.log(JSON.stringify(audits, null, 2));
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

    // Fix drifted rules if --fix
    let fixed = 0;
    if (fixMode && drifted.length > 0) {
      fixed = fixDriftedRules(loader.key, drifted);
    }

    audits.push({
      key: loader.key,
      pluginCount: pluginNames.size,
      dbCount: dbNames.size,
      newRules,
      removedRules,
      drifted,
      matched,
      fixed,
    });
  }

  if (jsonMode) {
    printJsonReport(audits);
  } else {
    printReport(audits);
  }

  const hasProblems = audits.some(
    (a) =>
      a.removedRules.length > 0 ||
      (a.drifted.length > 0 && a.fixed < a.drifted.length),
  );

  process.exit(hasProblems ? 1 : 0);
}

main();
