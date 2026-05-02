import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-implicit-coercion",
  description: "Disallow shorthand type conversions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-implicit-coercion",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 3,
    universality: 1,
  },
};
