import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unnecessary-type-conversion",
  description: "Disallow conversion idioms when they do not change the type or value of the expression",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.strict,
  docs: "https://typescript-eslint.io/rules/no-unnecessary-type-conversion",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
