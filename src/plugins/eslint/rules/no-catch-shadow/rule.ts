import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-catch-shadow",
  description: "Disallow `catch` clause parameters from shadowing variables in the outer scope",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["no-shadow"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-catch-shadow",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
