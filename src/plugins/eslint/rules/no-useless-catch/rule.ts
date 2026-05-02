import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-useless-catch",
  description: "Disallow unnecessary `catch` clauses",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-useless-catch",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 1,
    universality: 1,
  },
};
