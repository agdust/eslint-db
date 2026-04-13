import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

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
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
