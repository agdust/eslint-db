import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-magic-numbers",
  description: "Disallow magic numbers",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-magic-numbers",
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 4,
    universality: 4,
  },
};
