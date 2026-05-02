import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unused-vars",
  description: "Disallow unused variables",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-unused-vars",
  tags: [tags.category.bugPrevention, tags.feature.variable],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 2,
    universality: 3,
  },
};
