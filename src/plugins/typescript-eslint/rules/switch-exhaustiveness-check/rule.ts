import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "switch-exhaustiveness-check",
  description: "Require switch-case statements to be exhaustive",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/switch-exhaustiveness-check",
  tags: [],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
