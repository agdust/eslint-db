import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-implied-eval",
  description: "Disallow the use of `eval()`-like functions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-implied-eval",
  validated: false,
  tags: [tags.category.bugPrevention, tags.category.security, tags.scope.typescript],
  rates: {
    simplicity: 4,
    usefulness: 5,
    consensus: 5,
    reliability: 5,
  },
};
