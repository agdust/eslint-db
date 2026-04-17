import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-watch-after-await",
  description: "disallow asynchronously registered `watch`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-watch-after-await.html",
  tags: [],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 2,
    universality: 2,
  },
};
