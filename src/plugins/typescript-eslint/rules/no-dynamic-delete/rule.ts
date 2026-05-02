import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-dynamic-delete",
  description: "Disallow using the `delete` operator on computed key expressions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.strict,
  docs: "https://typescript-eslint.io/rules/no-dynamic-delete",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 2,
    universality: 2,
  },
};
