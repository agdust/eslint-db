import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-optional-chain",
  description: "Enforce using concise optional chain expressions instead of chained logical ands, negated logical ors, or empty objects",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.stylistic,
  docs: "https://typescript-eslint.io/rules/prefer-optional-chain",
  tags: [tags.category.convention],
  rates: {
    complexity: 3,
    usefulness: 2,
    controversiness: 3,
    universality: 2,
  },
};
