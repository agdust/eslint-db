import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-var",
  description: "Require `let` or `const` instead of `var`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-var",
  validated: false,
  tags: [tags.category.bestPractice, tags.feature.variable],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 4,
    reliability: 5,
  },
};
