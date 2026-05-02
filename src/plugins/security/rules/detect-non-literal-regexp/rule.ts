import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "detect-non-literal-regexp",
  description: "Detects \"RegExp(variable)\", which might allow an attacker to DOS your server with a long-running regular expression.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-non-literal-regexp.md",
  tags: [tags.category.security],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: 3,
  },
};
