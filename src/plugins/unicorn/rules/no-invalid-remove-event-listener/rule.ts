import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-invalid-remove-event-listener",
  description: "Prevent calling `EventTarget#removeEventListener()` with the result of an expression.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/no-invalid-remove-event-listener.md",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 5,
    reliability: 5,
  },
};
