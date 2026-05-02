import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "padding-around-after-all-blocks",
  description: "Enforce padding around `afterAll` blocks",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jest-community/eslint-plugin-jest/blob/v29.15.2/docs/rules/padding-around-after-all-blocks.md",
  tags: [tags.category.style],
  rates: {
    complexity: 2,
    usefulness: 2,
    controversiness: 2,
    universality: 2,
  },
};
