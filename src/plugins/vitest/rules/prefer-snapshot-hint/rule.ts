import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-snapshot-hint",
  description: "enforce including a hint with external snapshots",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-snapshot-hint.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 2,
    controversiness: 3,
    universality: 2,
  },
};
