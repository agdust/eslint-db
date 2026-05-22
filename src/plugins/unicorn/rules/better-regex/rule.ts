import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "better-regex",
  description: "Improve regexes by making them shorter, consistent, and safer.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/better-regex.md",
  validated: false,
  tags: [tags.category.convention, tags.feature.regex],
  rates: {
    simplicity: 3,
    usefulness: 2,
    consensus: 4,
    reliability: 4,
  },
};
