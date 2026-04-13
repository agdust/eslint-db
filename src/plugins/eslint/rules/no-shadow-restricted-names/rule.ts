import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-shadow-restricted-names",
  description: "Disallow identifiers from shadowing restricted names",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-shadow-restricted-names",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
