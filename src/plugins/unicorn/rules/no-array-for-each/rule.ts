import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-array-for-each",
  description: "Prefer `for…of` over the `forEach` method.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/no-array-for-each.md",
  tags: [tags.category.bestPractice, tags.feature.array],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 4,
    universality: null,
  },
};
