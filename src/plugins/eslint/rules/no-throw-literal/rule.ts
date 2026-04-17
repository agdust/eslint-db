import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-throw-literal",
  description: "Disallow throwing literals as exceptions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-throw-literal",
  tags: [],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
