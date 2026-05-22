import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-keyboard-event-key",
  description: "Prefer `KeyboardEvent#key` over `KeyboardEvent#keyCode`.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/prefer-keyboard-event-key.md",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 5,
    reliability: 5,
  },
};
