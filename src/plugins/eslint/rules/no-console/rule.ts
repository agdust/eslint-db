import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-console",
  description: "Disallow the use of `console`",
  category: "best-practices",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 3,
  controversiness: 3,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/no-console",
};
