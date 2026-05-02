import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-empty-function",
  description: "Disallow empty functions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.stylistic,
  docs: "https://typescript-eslint.io/rules/no-empty-function",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 3,
    universality: 3,
  },
};
