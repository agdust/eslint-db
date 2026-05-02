import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unused-vars",
  description: "disallow unused variable definitions of v-for directives or scope attributes",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-unused-vars.html",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 2,
    universality: 3,
  },
};
