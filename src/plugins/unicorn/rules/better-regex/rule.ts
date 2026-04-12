import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "better-regex",
  description: "Improve regexes by making them shorter, consistent, and safer",
  category: "regexp",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 3,
  usefulness: 3,
  controversiness: 1,
  recommended: true,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/better-regex.md",
};
