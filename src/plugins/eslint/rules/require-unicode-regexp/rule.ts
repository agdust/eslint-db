import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "require-unicode-regexp",
  description: "Enforce the use of `u` or `v` flag on regular expressions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/require-unicode-regexp",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 5,
    usefulness: 2,
    consensus: 3,
    reliability: 4,
  },
};
