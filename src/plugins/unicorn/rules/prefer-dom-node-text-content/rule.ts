import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-dom-node-text-content",
  description: "Prefer `.textContent` over `.innerText`.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/prefer-dom-node-text-content.md",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 5,
    usefulness: 2,
    consensus: 5,
    reliability: 5,
  },
};
