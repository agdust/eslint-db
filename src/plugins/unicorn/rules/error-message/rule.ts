import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "error-message",
  description: "Enforce passing a `message` value when creating a built-in error.",
  tags: [tags.type.bestPractice, tags.feature.errorHandling],
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 4,
  controversiness: 1,
  recommended: true,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/error-message.md",
};
