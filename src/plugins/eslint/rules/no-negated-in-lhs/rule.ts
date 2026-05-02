import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-negated-in-lhs",
  description: "Disallow negating the left operand in `in` expressions",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: ["no-unsafe-negation"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-negated-in-lhs",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
