import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "require-array-join-separator",
  description: "Enforce using the separator argument with `Array#join()`.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/require-array-join-separator.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 3,
    universality: 2,
  },
};
