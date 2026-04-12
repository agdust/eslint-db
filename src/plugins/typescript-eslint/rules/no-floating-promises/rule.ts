import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-floating-promises",
  description: "Require Promise-like statements to be handled appropriately",
  category: "possible-errors",
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: true,
  complexity: 3,
  usefulness: 5,
  controversiness: 1,
  recommended: true,
  docs: "https://typescript-eslint.io/rules/no-floating-promises/",
};
