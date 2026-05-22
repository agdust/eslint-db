import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "line-comment-position",
  description: "Enforce position of line comments",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.style/rules/line-comment-position",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 5,
    usefulness: 1,
    consensus: 3,
    reliability: 5,
  },
};
