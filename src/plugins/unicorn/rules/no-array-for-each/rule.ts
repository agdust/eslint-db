import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-array-for-each",
  description: "Prefer `for…of` over the `forEach` method.",
  tags: [tags.type.bestPractice, tags.feature.array],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  complexity: 3,
  usefulness: 3,
  controversiness: 4,
  recommended: true,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/no-array-for-each.md",
};
