import type { RuleData } from "../../../../types.js";
import { eslintTypes, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "constructor-super",
  description: "Require `super()` calls in constructors",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/constructor-super",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
