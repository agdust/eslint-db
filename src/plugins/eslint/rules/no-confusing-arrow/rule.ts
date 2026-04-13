import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-confusing-arrow",
  description: "Disallow arrow functions where they could be confused with comparisons",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["no-confusing-arrow"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-confusing-arrow",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
