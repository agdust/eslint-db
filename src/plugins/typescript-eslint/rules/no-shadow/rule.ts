import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-shadow",
  description: "Disallow variable declarations from shadowing variables declared in the outer scope (TypeScript-aware)",
  category: "variables",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 3,
  usefulness: 4,
  controversiness: 2,
  recommended: false,
  docs: "https://typescript-eslint.io/rules/no-shadow/",
};
