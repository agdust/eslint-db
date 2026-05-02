import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "quote-props",
  description: "Require quotes around object literal property names",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["quote-props"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/quote-props",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
