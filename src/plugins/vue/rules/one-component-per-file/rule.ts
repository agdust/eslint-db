import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "one-component-per-file",
  description: "enforce that each component should be in its own file",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/one-component-per-file.html",
  tags: [],
  rates: {
    complexity: 2,
    usefulness: 2,
    controversiness: 2,
    universality: 2,
  },
};
