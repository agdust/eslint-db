import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unnecessary-condition",
  description: "Disallow conditionals where the type is always truthy or always falsy",
  category: "typescript",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: true,
  complexity: 3,
  usefulness: 4,
  controversiness: 2,
  recommended: "strict",
  docs: "https://typescript-eslint.io/rules/no-unnecessary-condition/",
};
