import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-labels",
  description: "Disallow labeled statements",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-labels",
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 2,
    universality: 1,
  },
};
