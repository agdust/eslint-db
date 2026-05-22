import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-implied-eval",
  description: "Disallow the use of `eval()`-like methods",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-implied-eval",
  validated: false,
  tags: [tags.category.bugPrevention, tags.category.security],
  rates: {
    simplicity: 4,
    usefulness: 5,
    consensus: 5,
    reliability: 5,
  },
};
