import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "require-to-throw-message",
  description: "Require a message for `toThrow()`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jest-community/eslint-plugin-jest/blob/v29.15.2/docs/rules/require-to-throw-message.md",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 4,
    usefulness: 2,
    consensus: 4,
    reliability: 4,
  },
};
