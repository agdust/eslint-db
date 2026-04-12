import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-else-return",
  description: "Disallow `else` blocks after `return` statements in `if` statements",
  category: "best-practices",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 3,
  controversiness: 3,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/no-else-return",
};
