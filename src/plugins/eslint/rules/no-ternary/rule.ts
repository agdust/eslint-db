import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-ternary",
  description: "Disallow ternary operators",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-ternary",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 5,
    universality: 1,
  },
};
