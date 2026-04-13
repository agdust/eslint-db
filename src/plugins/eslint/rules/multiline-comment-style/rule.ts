import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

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
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
