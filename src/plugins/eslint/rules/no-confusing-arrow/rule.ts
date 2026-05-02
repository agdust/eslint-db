import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-confusing-arrow",
  description:
    "Disallow arrow functions where they could be confused with comparisons",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["no-confusing-arrow"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-confusing-arrow",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
