import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "component-options-name-casing",
  description: "enforce the casing of component name in `components` options",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/component-options-name-casing.html",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 4,
    usefulness: 2,
    consensus: 4,
    reliability: 4,
  },
};
