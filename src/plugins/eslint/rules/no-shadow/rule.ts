import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-shadow",
  description: "Disallow variable declarations from shadowing variables declared in the outer scope",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-shadow",
  validated: false,
  tags: [tags.category.bugPrevention, tags.feature.variable],
  rates: {
    simplicity: 3,
    usefulness: 4,
    consensus: 4,
    reliability: 3,
  },
};
