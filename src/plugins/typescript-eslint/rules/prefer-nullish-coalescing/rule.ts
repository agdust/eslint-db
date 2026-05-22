import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-nullish-coalescing",
  description: "Enforce using the nullish coalescing operator instead of logical assignments or chaining",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.stylistic,
  docs: "https://typescript-eslint.io/rules/prefer-nullish-coalescing",
  validated: false,
  tags: [tags.category.bugPrevention, tags.scope.typescript],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 3,
    reliability: 3,
  },
};
