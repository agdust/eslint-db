import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-var",
  description: "Require `let` or `const` instead of `var`",
  category: "es6",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 5,
  controversiness: 1,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/no-var",
};
