import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-delete-var",
  description: "Disallow deleting variables",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-delete-var",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 5,
    usefulness: 4,
    consensus: 5,
    reliability: 5,
  },
};
