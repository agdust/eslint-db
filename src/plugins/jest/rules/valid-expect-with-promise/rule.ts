import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "valid-expect-with-promise",
  description: "Require that `resolve` and `reject` modifiers are present (and only) for promise-like types",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: null,
  docs: "https://github.com/jest-community/eslint-plugin-jest/blob/v29.15.2/docs/rules/valid-expect-with-promise.md",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
