import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-redundant-type-constituents",
  description: "Disallow members of unions and intersections that do nothing or override type information",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-redundant-type-constituents",
  tags: [tags.category.convention],
  rates: {
    complexity: 3,
    usefulness: 1,
    controversiness: 2,
    universality: 2,
  },
};
