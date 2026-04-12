import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-array-for-each",
  description: "Prefer `for…of` over the `forEach` method.",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/no-array-for-each.md",
  tags: [tags.type.bestPractice, tags.feature.array],
  complexity: 3,
  usefulness: 3,
  controversiness: 4,
};
