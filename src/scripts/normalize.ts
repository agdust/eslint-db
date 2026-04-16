import type { RuleData, RuleSet } from "../types.js";
import type { RuleMeta } from "./plugin-loaders.js";

// Fields that can be compared automatically between the plugin and the db.
export type SyncableFields = Pick<
  RuleData,
  | "eslintType"
  | "description"
  | "isDeprecated"
  | "replacedBy"
  | "hasAutoFix"
  | "hasSuggestions"
  | "requiresTypeChecking"
  | "belongsToSet"
  | "docs"
>;

function normalizeSet(raw: unknown): RuleSet | null {
  if (raw === true || raw === "recommended") return "recommended";
  if (raw === "strict") return "strict";
  if (raw === "stylistic") return "stylistic";
  if (typeof raw === "object" && raw !== null && "recommended" in raw) {
    return (raw as { recommended?: boolean }).recommended
      ? "recommended"
      : null;
  }
  return null;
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

const VALID_ESLINT_TYPES = new Set(["problem", "suggestion", "layout"]);

export function normalize(meta: RuleMeta): SyncableFields {
  const rawType = meta.type ?? "suggestion";
  const eslintType = VALID_ESLINT_TYPES.has(rawType)
    ? (rawType as RuleData["eslintType"])
    : "problem";
  return {
    eslintType,
    description: meta.docs?.description ?? "",
    isDeprecated: typeof meta.deprecated === "object" ? true : !!meta.deprecated,
    replacedBy: extractReplacedBy(meta),
    hasAutoFix: !!meta.fixable,
    hasSuggestions: !!meta.hasSuggestions,
    requiresTypeChecking: !!meta.docs?.requiresTypeChecking,
    belongsToSet: normalizeSet(meta.docs?.recommended),
    docs: meta.docs?.url ?? "",
  };
}
