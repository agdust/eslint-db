import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-number-properties",
  description: "Prefer `Number` static properties over global ones.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/prefer-number-properties.md",
  tags: [tags.category.bestPractice, tags.feature.number],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 1,
    universality: null,
  },
};
