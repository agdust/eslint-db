import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "sort-type-constituents",
  description: "Enforce constituents of a type union/intersection to be sorted alphabetically",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["perfectionist/sort-intersection-types", "perfectionist/sort-union-types"],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/sort-type-constituents",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 3,
    universality: 2,
  },
};
