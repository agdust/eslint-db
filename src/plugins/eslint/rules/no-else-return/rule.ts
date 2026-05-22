import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-else-return",
  description: "Disallow `else` blocks after `return` statements in `if` statements",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-else-return",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 5,
    usefulness: 2,
    consensus: 3,
    reliability: 5,
  },
};
