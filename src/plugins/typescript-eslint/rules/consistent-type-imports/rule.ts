import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "consistent-type-imports",
  description: "Enforce consistent usage of type imports",
  category: "typescript",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 4,
  controversiness: 2,
  recommended: false,
  docs: "https://typescript-eslint.io/rules/consistent-type-imports/",
};
