import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-side-effects-in-computed-properties",
  description: "disallow side effects in computed properties",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-side-effects-in-computed-properties.html",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
