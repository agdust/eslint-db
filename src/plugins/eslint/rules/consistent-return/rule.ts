import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "consistent-return",
  description: "Require `return` statements to either always or never specify values",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/consistent-return",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 3,
    usefulness: 4,
    consensus: 4,
    reliability: 3,
  },
};
