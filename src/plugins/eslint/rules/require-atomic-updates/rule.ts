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
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 2,
    usefulness: 4,
    consensus: 5,
    reliability: 2,
  },
};
