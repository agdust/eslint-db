import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-eval",
  description: "Disallow the use of `eval()`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-eval",
  validated: false,
  tags: [tags.category.bugPrevention, tags.category.security],
  rates: {
    simplicity: 5,
    usefulness: 5,
    consensus: 5,
    reliability: 5,
  },
};
