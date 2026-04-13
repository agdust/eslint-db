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
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 4,
    usefulness: 3,
    controversiness: 2,
    universality: null,
  },
};
