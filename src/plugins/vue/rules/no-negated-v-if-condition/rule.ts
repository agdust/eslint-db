import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-negated-v-if-condition",
  description: "disallow negated conditions in v-if/v-else",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-negated-v-if-condition.html",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
