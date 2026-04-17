import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-v-text-v-html-on-component",
  description: "disallow v-text / v-html on component",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-v-text-v-html-on-component.html",
  tags: [],
  rates: {
    complexity: 2,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
