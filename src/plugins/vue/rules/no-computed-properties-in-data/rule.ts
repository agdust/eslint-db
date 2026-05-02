import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-computed-properties-in-data",
  description: "disallow accessing computed properties in `data`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-computed-properties-in-data.html",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 2,
    universality: 2,
  },
};
