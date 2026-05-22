import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-array-find",
  description: "Prefer `.find(…)` and `.findLast(…)` over the first or last element from `.filter(…)`.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/prefer-array-find.md",
  validated: false,
  tags: [tags.category.performance],
  rates: {
    simplicity: 4,
    usefulness: 2,
    consensus: 5,
    reliability: 5,
  },
};
