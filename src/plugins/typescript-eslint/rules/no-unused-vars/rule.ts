import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unused-vars",
  description: "Disallow unused variables",
  category: "variables",
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 5,
  controversiness: 1,
  recommended: true,
  docs: "https://typescript-eslint.io/rules/no-unused-vars",
};
