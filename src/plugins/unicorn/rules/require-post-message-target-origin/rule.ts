import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "require-post-message-target-origin",
  description: "Enforce using the `targetOrigin` argument with `window.postMessage()`.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/require-post-message-target-origin.md",
  validated: false,
  tags: [tags.category.error, tags.category.security],
  rates: {
    simplicity: 5,
    usefulness: 4,
    consensus: 5,
    reliability: 4,
  },
};
