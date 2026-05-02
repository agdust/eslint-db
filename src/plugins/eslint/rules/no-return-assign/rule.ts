import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-return-assign",
  description: "Disallow assignment operators in `return` statements",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-return-assign",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
