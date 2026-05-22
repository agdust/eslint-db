import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unnecessary-assertion",
  description: "Disallow unnecessary assertions based on types",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: null,
  docs: "https://github.com/jest-community/eslint-plugin-jest/blob/v29.15.2/docs/rules/no-unnecessary-assertion.md",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 3,
    usefulness: 2,
    consensus: 4,
    reliability: 4,
  },
};
