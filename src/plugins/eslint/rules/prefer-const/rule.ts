import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-const",
  description: "Require `const` declarations for variables that are never reassigned after declared",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/prefer-const",
  validated: false,
  tags: [tags.category.bestPractice, tags.feature.variable],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
