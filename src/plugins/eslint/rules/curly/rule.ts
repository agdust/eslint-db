import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "curly",
  description: "Enforce consistent brace style for all control statements",
  category: "best-practices",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 4,
  controversiness: 3,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/curly",
};
