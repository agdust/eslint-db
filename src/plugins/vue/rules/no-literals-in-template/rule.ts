import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-literals-in-template",
  description: "disallow object, array, and function literals in template",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-literals-in-template.html",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
