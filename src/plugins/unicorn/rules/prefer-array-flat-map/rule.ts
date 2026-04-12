import type { RuleData } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-array-flat-map",
  description: "Prefer Array#flatMap over Array#map followed by Array#flat",
  category: "best-practices",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 3,
  controversiness: 1,
  recommended: true,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-array-flat-map.md",
};
