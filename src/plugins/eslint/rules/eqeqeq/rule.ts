import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "eqeqeq",
  description: "Require the use of `===` and `!==`",
  category: "best-practices",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 5,
  controversiness: 1,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/eqeqeq",
};
