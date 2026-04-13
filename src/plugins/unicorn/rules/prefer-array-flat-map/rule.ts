import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-array-flat-map",
  description: "Prefer `.flatMap(…)` over `.map(…).flat()`.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/prefer-array-flat-map.md",
  tags: [tags.category.bestPractice, tags.feature.array],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 1,
    universality: null,
  },
};
