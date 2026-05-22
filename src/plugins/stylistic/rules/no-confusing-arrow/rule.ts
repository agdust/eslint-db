import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-confusing-arrow",
  description: "Disallow arrow functions where they could be confused with comparisons",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.style/rules/no-confusing-arrow",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 5,
    usefulness: 1,
    consensus: 3,
    reliability: 5,
  },
};
