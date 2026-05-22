import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "default-case",
  description: "Require `default` cases in `switch` statements",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/default-case",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 3,
    reliability: 4,
  },
};
