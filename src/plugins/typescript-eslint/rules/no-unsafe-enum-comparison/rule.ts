import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-enum-comparison",
  description: "Disallow comparing an enum value with a non-enum value",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-unsafe-enum-comparison",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
