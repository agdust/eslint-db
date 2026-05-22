import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-new-func",
  description: "Disallow `new` operators with the `Function` object",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-new-func",
  validated: false,
  tags: [tags.category.security],
  rates: {
    simplicity: 5,
    usefulness: 4,
    consensus: 5,
    reliability: 5,
  },
};
