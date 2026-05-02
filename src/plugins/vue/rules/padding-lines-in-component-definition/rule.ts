import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "padding-lines-in-component-definition",
  description: "require or disallow padding lines in component definition",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/padding-lines-in-component-definition.html",
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 3,
    universality: 2,
  },
};
