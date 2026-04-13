import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-explicit-any",
  description: "Disallow the `any` type",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-explicit-any",
  tags: [tags.category.bestPractice, tags.scope.typescript, tags.feature.type],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 3,
    universality: null,
  },
};
