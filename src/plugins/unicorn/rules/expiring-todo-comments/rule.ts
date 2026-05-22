import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "expiring-todo-comments",
  description: "Add expiration conditions to TODO comments.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/expiring-todo-comments.md",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 3,
    reliability: 3,
  },
};
