import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-deprecated-v-is",
  description: "disallow deprecated `v-is` directive (in Vue.js 3.1.0+)",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-deprecated-v-is.html",
  tags: [],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
