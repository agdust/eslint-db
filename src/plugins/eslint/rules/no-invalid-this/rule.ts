import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-invalid-this",
  description: "Disallow use of `this` in contexts where the value of `this` is `undefined`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-invalid-this",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 2,
    universality: 3,
  },
};
