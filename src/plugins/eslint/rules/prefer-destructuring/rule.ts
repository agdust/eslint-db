import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-destructuring",
  description: "Require destructuring from arrays and/or objects",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/prefer-destructuring",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 4,
    usefulness: 2,
    consensus: 2,
    reliability: 3,
  },
};
