import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-return",
  description: "Disallow returning a value with type `any` from a function",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-unsafe-return",
  tags: [tags.category.bugPrevention, tags.scope.typescript, tags.feature.type],
  rates: {
    complexity: 3,
    usefulness: 5,
    controversiness: 1,
    universality: 2,
  },
};
