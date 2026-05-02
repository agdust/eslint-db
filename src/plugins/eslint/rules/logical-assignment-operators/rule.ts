import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "logical-assignment-operators",
  description: "Require or disallow logical assignment operator shorthand",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/logical-assignment-operators",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 2,
    controversiness: 3,
    universality: 2,
  },
};
