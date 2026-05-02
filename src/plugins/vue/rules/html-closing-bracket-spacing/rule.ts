import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "html-closing-bracket-spacing",
  description: "require or disallow a space before tag's closing brackets",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/html-closing-bracket-spacing.html",
  tags: [tags.category.style],
  rates: {
    complexity: 2,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
