import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-useless-escape",
  description: "Disallow unnecessary escape characters",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-useless-escape",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
