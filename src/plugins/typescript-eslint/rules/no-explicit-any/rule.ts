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
  validated: false,
  tags: [tags.category.bestPractice, tags.scope.typescript, tags.feature.type],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 2,
    reliability: 2,
  },
};
