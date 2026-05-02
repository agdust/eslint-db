import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "require-valid-default-prop",
  description: "enforce props default values to be valid",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/require-valid-default-prop.html",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
