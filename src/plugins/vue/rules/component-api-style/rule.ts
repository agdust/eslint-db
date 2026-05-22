import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "component-api-style",
  description: "enforce component API style",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/component-api-style.html",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 4,
    usefulness: 2,
    consensus: 3,
    reliability: 4,
  },
};
