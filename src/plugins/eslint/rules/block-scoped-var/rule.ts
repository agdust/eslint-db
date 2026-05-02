import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "block-scoped-var",
  description: "Enforce the use of variables within the scope they are defined",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/block-scoped-var",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
