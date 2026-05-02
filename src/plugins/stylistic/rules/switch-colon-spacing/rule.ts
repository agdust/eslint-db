import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "switch-colon-spacing",
  description: "Enforce spacing around colons of switch statements",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.style/rules/switch-colon-spacing",
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
