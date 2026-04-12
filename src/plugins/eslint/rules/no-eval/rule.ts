import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-eval",
  description: "Disallow the use of `eval()`",
  category: "security",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 5,
  controversiness: 1,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/no-eval",
};
