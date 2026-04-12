import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-array-for-each",
  description: "Prefer for...of over Array#forEach",
  category: "best-practices",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 3,
  usefulness: 3,
  controversiness: 4,
  recommended: true,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-array-for-each.md",
};
