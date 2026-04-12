import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "better-regex",
  description: "Improve regexes by making them shorter, consistent, and safer.",
  tags: [tags.type.bestPractice, tags.feature.regex],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 3,
  usefulness: 3,
  controversiness: 1,
  recommended: false,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/better-regex.md",
};
