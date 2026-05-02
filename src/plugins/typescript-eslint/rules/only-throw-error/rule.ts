import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "only-throw-error",
  description: "Disallow throwing non-`Error` values as exceptions",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/only-throw-error",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
