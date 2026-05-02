import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "require-atomic-updates",
  description: "Disallow assignments that can lead to race conditions due to usage of `await` or `yield`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/require-atomic-updates",
  tags: [tags.category.error],
  rates: {
    complexity: 4,
    usefulness: 4,
    controversiness: 1,
    universality: 4,
  },
};
