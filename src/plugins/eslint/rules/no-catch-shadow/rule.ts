import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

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
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
