import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-undefined",
  description: "Disallow the use of `undefined` as an identifier",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-undefined",
  tags: [],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 4,
    universality: 1,
  },
};
