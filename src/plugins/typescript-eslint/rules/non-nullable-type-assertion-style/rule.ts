import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "non-nullable-type-assertion-style",
  description: "Enforce non-null assertions over explicit type assertions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.stylistic,
  docs: "https://typescript-eslint.io/rules/non-nullable-type-assertion-style",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
