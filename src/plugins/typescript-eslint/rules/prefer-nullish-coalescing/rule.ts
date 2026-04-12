import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-nullish-coalescing",
  description: "Enforce using the nullish coalescing operator instead of logical assignments or chaining",
  category: "typescript",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: true,
  complexity: 2,
  usefulness: 4,
  controversiness: 2,
  recommended: "stylistic",
  docs: "https://typescript-eslint.io/rules/prefer-nullish-coalescing/",
};
