import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-array-for-each",
  description: "Prefer `for…of` over the `forEach` method.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/no-array-for-each.md",
  validated: false,
  tags: [tags.category.convention, tags.feature.array],
  rates: {
    simplicity: 4,
    usefulness: 2,
    consensus: 2,
    reliability: 3,
  },
};
