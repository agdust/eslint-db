import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-empty-function",
  description: "Disallow empty functions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-empty-function",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 5,
    usefulness: 2,
    consensus: 3,
    reliability: 3,
  },
};
