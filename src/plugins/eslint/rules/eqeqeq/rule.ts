import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "eqeqeq",
  description: "Require the use of `===` and `!==`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/eqeqeq",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 2,
    universality: 2,
  },
};
