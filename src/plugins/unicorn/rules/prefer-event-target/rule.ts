import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-event-target",
  description: "Prefer `EventTarget` over `EventEmitter`.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/prefer-event-target.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 2,
    universality: 1,
  },
};
