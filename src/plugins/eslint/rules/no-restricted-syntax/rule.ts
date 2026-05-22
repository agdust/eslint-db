import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-restricted-syntax",
  description: "Disallow specified syntax",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-restricted-syntax",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 5,
  },
};
