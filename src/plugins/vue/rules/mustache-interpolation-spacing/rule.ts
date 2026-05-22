import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "mustache-interpolation-spacing",
  description: "enforce unified spacing in mustache interpolations",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/mustache-interpolation-spacing.html",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 4,
    usefulness: 1,
    consensus: 3,
    reliability: 5,
  },
};
