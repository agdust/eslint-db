import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-side-effects-in-computed-properties",
  description: "disallow side effects in computed properties",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-side-effects-in-computed-properties.html",
  tags: [tags.category.error],
  rates: {
    complexity: 3,
    usefulness: 5,
    controversiness: 2,
    universality: 2,
  },
};
