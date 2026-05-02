import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "func-names",
  description: "Require or disallow named `function` expressions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/func-names",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 3,
    universality: 2,
  },
};
