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
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 3,
    reliability: 4,
  },
};
