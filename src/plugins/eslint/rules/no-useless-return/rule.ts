import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-useless-return",
  description: "Disallow redundant return statements",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-useless-return",
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 1,
    universality: null,
  },
};
