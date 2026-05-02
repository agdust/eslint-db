import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-expect-assertions",
  description: "enforce using expect assertions instead of callbacks",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-expect-assertions.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 2,
    controversiness: 3,
    universality: 2,
  },
};
