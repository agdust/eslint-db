import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "strict-boolean-expressions",
  description: "Disallow certain types in boolean expressions",
  category: "typescript",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: true,
  complexity: 4,
  usefulness: 3,
  controversiness: 4,
  recommended: false,
  docs: "https://typescript-eslint.io/rules/strict-boolean-expressions/",
};
