import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "max-params",
  description: "Enforce a maximum number of parameters in function definitions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/max-params",
  tags: [],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 3,
    universality: 3,
  },
};
