import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-return-wrap",
  description: "Disallow wrapping values in `Promise.resolve` or `Promise.reject` when not needed.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/eslint-community/eslint-plugin-promise/blob/main/docs/rules/no-return-wrap.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 2,
    universality: 2,
  },
};
