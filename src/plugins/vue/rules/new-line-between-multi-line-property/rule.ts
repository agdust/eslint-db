import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "new-line-between-multi-line-property",
  description: "enforce new lines between multi-line properties in Vue components",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/new-line-between-multi-line-property.html",
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 3,
    universality: 2,
  },
};
