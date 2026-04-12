import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unused-vars",
  description: "Disallow unused variables (TypeScript-aware)",
  category: "variables",
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 5,
  controversiness: 1,
  recommended: true,
  docs: "https://typescript-eslint.io/rules/no-unused-vars/",
};
