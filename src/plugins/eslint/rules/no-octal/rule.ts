import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-octal",
  description: "Disallow octal literals",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-octal",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
