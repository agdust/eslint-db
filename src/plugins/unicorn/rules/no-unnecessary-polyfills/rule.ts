import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unnecessary-polyfills",
  description: "Enforce the use of built-in methods instead of unnecessary polyfills.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/no-unnecessary-polyfills.md",
  validated: false,
  tags: [tags.category.performance],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 3,
  },
};
