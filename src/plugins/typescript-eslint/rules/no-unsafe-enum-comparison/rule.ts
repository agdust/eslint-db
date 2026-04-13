import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-enum-comparison",
  description: "Disallow comparing an enum value with a non-enum value",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-unsafe-enum-comparison",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
