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
  tags: [tags.category.bestPractice, tags.scope.typescript],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 2,
    universality: null,
  },
};
