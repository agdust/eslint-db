import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-as-const",
  description: "Enforce the use of `as const` over literal type",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/prefer-as-const",
  tags: [],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 1,
    universality: 1,
  },
};
