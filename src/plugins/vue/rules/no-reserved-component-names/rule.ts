import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-reserved-component-names",
  description: "disallow the use of reserved names in component definitions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-reserved-component-names.html",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
