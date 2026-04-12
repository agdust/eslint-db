import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "filename-case",
  description: "Enforce a case style for filenames.",
  category: "style",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 3,
  controversiness: 3,
  recommended: true,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/filename-case.md",
};
