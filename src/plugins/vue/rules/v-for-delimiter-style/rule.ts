import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "v-for-delimiter-style",
  description: "enforce `v-for` directive's delimiter style",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/v-for-delimiter-style.html",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
