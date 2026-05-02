import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "valid-v-else",
  description: "enforce valid `v-else` directives",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/valid-v-else.html",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
