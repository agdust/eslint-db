import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-argument",
  description: "Disallow calling a function with a value with type `any`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-unsafe-argument",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 3,
    usefulness: 5,
    controversiness: 1,
    universality: 2,
  },
};
