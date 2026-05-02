import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-negation",
  description: "Disallow negating the left operand of relational operators",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-unsafe-negation",
  tags: [tags.category.error],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
