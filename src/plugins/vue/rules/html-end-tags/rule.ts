import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "html-end-tags",
  description: "enforce end tag style",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/html-end-tags.html",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
