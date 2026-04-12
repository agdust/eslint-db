import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-instanceof-array",
  description: "Disallow using instanceof with Array",
  category: "possible-errors",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 4,
  controversiness: 1,
  recommended: true,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-instanceof-array.md",
};
