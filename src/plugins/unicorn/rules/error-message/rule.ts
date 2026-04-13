import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "error-message",
  description: "Enforce passing a `message` value when creating a built-in error.",
  type: "problem",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/error-message.md",
  tags: [tags.type.bestPractice, tags.feature.errorHandling],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: null,
  },
};
