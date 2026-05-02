import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "multiline-comment-style",
  description: "Enforce a particular style for multiline comments",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["multiline-comment-style"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/multiline-comment-style",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 3,
    universality: 2,
  },
};
