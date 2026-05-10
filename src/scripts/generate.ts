import fs from "node:fs";
import path from "node:path";
import type { RuleMeta } from "./plugin-loaders.js";
import { pluginLoaders } from "./plugin-loaders.js";
import { normalize, type SyncableFields } from "./normalize.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const RESERVED_WORDS = new Set([
  "break", "case", "catch", "continue", "debugger", "default", "delete",
  "do", "else", "export", "extends", "finally", "for", "function", "if",
  "import", "in", "instanceof", "new", "return", "super", "switch", "this",
  "throw", "try", "typeof", "var", "void", "while", "with", "yield",
  "class", "const", "enum", "let", "static", "implements", "interface",
  "package", "private", "protected", "public",
]);

/** "no-console" → "noConsole", "prefer-global/buffer" → "preferGlobalBuffer" */
function toCamelCase(name: string): string {
  const camel = name.replace(/[-/]([a-z])/g, (_, c: string) => c.toUpperCase());
  return RESERVED_WORDS.has(camel) ? `${camel}_` : camel;
}

/** "@typescript-eslint" → "typescript-eslint", "eslint" → "eslint" */
function pluginDirName(key: string): string {
  return key.replace(/^@/, "");
}

/** "problem" → "eslintTypes.problem" */
function eslintTypeExpr(value: string): string {
  return `eslintTypes.${value}`;
}

/** "recommended" → "sets.recommended", null → "null" */
function belongsToSetExpr(value: string | null): string {
  return value === null ? "null" : `sets.${value}`;
}

// ---------------------------------------------------------------------------
// Code generation
// ---------------------------------------------------------------------------

function generateRuleFile(name: string, fields: SyncableFields): string {
  // Base depth is 4 (src/plugins/<plugin>/rules/<rule>/rule.ts → src/types.ts)
  // Each slash in the rule name adds one more level of nesting
  const slashCount = (name.match(/\//g) ?? []).length;
  const depth = 4 + slashCount;
  const typesPath = "../".repeat(depth) + "types.js";

  const needsSets = fields.belongsToSet !== null;
  const imports = needsSets
    ? `import { sets, eslintTypes } from "${typesPath}";`
    : `import { eslintTypes } from "${typesPath}";`;

  const replacedByStr =
    fields.replacedBy.length === 0
      ? "[]"
      : `[${fields.replacedBy.map((r) => JSON.stringify(r)).join(", ")}]`;

  return `import type { RuleData } from "${typesPath}";
${imports}

export const rule: RuleData = {
  name: ${JSON.stringify(name)},
  description: ${JSON.stringify(fields.description)},
  eslintType: ${eslintTypeExpr(fields.eslintType)},
  isDeprecated: ${fields.isDeprecated},
  replacedBy: ${replacedByStr},
  hasAutoFix: ${fields.hasAutoFix},
  hasSuggestions: ${fields.hasSuggestions},
  requiresTypeChecking: ${fields.requiresTypeChecking},
  belongsToSet: ${belongsToSetExpr(fields.belongsToSet)},
  docs: ${JSON.stringify(fields.docs)},
  validated: false,
  tags: [],
  rates: {
    simplicity: null,
    usefulness: null,
    consensus: null,
    reliability: null,
  },
};
`;
}

function updatePluginIndex(
  indexPath: string,
  newRules: { name: string; camelName: string }[],
): void {
  const content = fs.readFileSync(indexPath, "utf-8");
  const lines = content.split("\n");

  // Sort new rules alphabetically by name
  const sorted = [...newRules].sort((a, b) => a.name.localeCompare(b.name));

  const importLines = sorted.map(
    (r) =>
      `import { rule as ${r.camelName} } from "./rules/${r.name}/rule.js";`,
  );
  const entryLines = sorted.map(
    (r) => `    [${r.camelName}.name]: ${r.camelName},`,
  );

  // --- Insert imports ---
  // Find the last `import { rule as ...` line, or fall back to the last
  // top-level import line (for fresh skeletons with no rule imports yet)
  let lastImportIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith("import { rule as ")) {
      lastImportIdx = i;
    }
  }
  if (lastImportIdx === -1) {
    // Fresh skeleton — insert after last top-level import
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith("import ")) {
        lastImportIdx = i;
      }
    }
  }
  if (lastImportIdx === -1) {
    console.error(`ERROR: No import lines found in ${indexPath}`);
    process.exit(1);
  }

  // --- Insert rule entries ---
  // Find the last `[...name]: ...,` line inside the rules block,
  // or fall back to the `rules: {}` or `rules: {` line for fresh skeletons
  let lastEntryIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s+\[.*\.name\]:/.test(lines[i])) {
      lastEntryIdx = i;
    }
  }
  if (lastEntryIdx === -1) {
    // Fresh skeleton — find `rules: {},` or `rules: {` and insert inside
    for (let i = 0; i < lines.length; i++) {
      if (/^\s+rules:\s*\{\s*\},?\s*$/.test(lines[i])) {
        // Expand `rules: {},` to `rules: {\n  },`
        const indent = lines[i].match(/^(\s+)/)?.[1] ?? "  ";
        lines[i] = `${indent}rules: {`;
        lines.splice(i + 1, 0, `${indent}},`);
        lastEntryIdx = i;
        break;
      }
      if (/^\s+rules:\s*\{\s*$/.test(lines[i])) {
        lastEntryIdx = i;
        break;
      }
    }
  }
  if (lastEntryIdx === -1) {
    console.error(`ERROR: No rules block found in ${indexPath}`);
    process.exit(1);
  }

  // Insert entries first (higher index) so that import insertion indices stay valid
  lines.splice(lastEntryIdx + 1, 0, ...entryLines);
  lines.splice(lastImportIdx + 1, 0, ...importLines);

  fs.writeFileSync(indexPath, lines.join("\n"));
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  const args = process.argv.slice(2);

  // Parse --plugin <name> or bare positional arg
  let pluginKey: string | undefined;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--plugin" && args[i + 1]) {
      pluginKey = args[i + 1];
      break;
    }
    if (!args[i].startsWith("-")) {
      pluginKey = args[i];
      break;
    }
  }

  const loaderKeys = pluginLoaders.map((l) => l.key);

  if (!pluginKey) {
    console.error(
      `Usage: npm run generate -- --plugin <name>\nAvailable plugins: ${loaderKeys.join(", ")}`,
    );
    process.exit(1);
  }

  const loader = pluginLoaders.find((l) => l.key === pluginKey);
  if (!loader) {
    console.error(
      `Unknown plugin: ${pluginKey}\nAvailable plugins: ${loaderKeys.join(", ")}`,
    );
    process.exit(1);
  }

  const dirName = pluginDirName(loader.key);
  const pluginDir = path.resolve("src/plugins", dirName);
  const indexPath = path.join(pluginDir, "index.ts");

  if (!fs.existsSync(indexPath)) {
    console.error(
      `ERROR: ${indexPath} does not exist.\n` +
        `New plugins need manual skeleton creation first (description, url, configs).\n` +
        `The generator only expands existing plugins.`,
    );
    process.exit(1);
  }

  // Load plugin rules from the actual ESLint plugin
  let pluginRules: Map<string, { meta?: RuleMeta }>;
  try {
    pluginRules = await loader.loadRules();
  } catch (err) {
    console.error(
      `Failed to load plugin "${loader.key}": ${err instanceof Error ? err.message : err}`,
    );
    process.exit(1);
  }

  // Find existing rules by reading the rules/ directory
  const rulesDir = path.join(pluginDir, "rules");
  const existingRules = new Set<string>();
  if (fs.existsSync(rulesDir)) {
    for (const entry of fs.readdirSync(rulesDir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        existingRules.add(entry.name);
      }
    }
  }

  // Detect new rules
  const newRules: { name: string; camelName: string; fields: SyncableFields }[] = [];
  for (const [name, ruleObj] of [...pluginRules.entries()].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    if (existingRules.has(name)) continue;
    const meta = ruleObj.meta ?? {};
    const fields = normalize(meta);
    newRules.push({ name, camelName: toCamelCase(name), fields });
  }

  if (newRules.length === 0) {
    console.log(`No new rules to generate for "${loader.key}".`);
    return;
  }

  // Generate rule files
  let created = 0;
  for (const rule of newRules) {
    const ruleDir = path.join(rulesDir, rule.name);
    fs.mkdirSync(ruleDir, { recursive: true });
    const filePath = path.join(ruleDir, "rule.ts");
    fs.writeFileSync(filePath, generateRuleFile(rule.name, rule.fields));
    created++;
  }

  // Update plugin index.ts
  updatePluginIndex(
    indexPath,
    newRules.map((r) => ({ name: r.name, camelName: r.camelName })),
  );

  // Summary
  console.log(`\nGenerated ${created} rule(s) for "${loader.key}":\n`);
  for (const rule of newRules) {
    console.log(`  ${rule.name}`);
  }
  console.log(
    `\nNext steps:\n` +
      `  1. npm run build — verify no type errors\n` +
      `  2. npm test — verify all tests pass\n` +
      `  3. npm run audit — verify 0 drift\n` +
      `  4. Review generated rules and add tags/rates as needed\n`,
  );
}

main();
