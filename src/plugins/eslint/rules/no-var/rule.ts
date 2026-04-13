import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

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
  tags: [tags.category.bestPractice, tags.feature.variable],
  rates: {
    complexity: 1,
    usefulness: 5,
    controversiness: 1,
    universality: null,
  },
};
