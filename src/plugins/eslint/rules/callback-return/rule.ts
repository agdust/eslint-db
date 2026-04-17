import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "callback-return",
  description: "Require `return` statements after callbacks",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["callback-return"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/callback-return",
  tags: [],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 3,
  },
};
