import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-mutating-props",
  description: "disallow mutation of component props",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-mutating-props.html",
  tags: [],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 1,
    universality: 2,
  },
};
