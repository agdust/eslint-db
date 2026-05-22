import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "error-message",
  description: "Enforce passing a `message` value when creating a built-in error.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/error-message.md",
  validated: false,
  tags: [tags.category.bugPrevention, tags.feature.errorHandling],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
