import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-find",
  description: "Enforce the use of Array.prototype.find() over Array.prototype.filter() followed by [0] when looking for a single result",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.stylistic,
  docs: "https://typescript-eslint.io/rules/prefer-find",
  tags: [tags.category.performance],
  rates: {
    complexity: 2,
    usefulness: 2,
    controversiness: 2,
    universality: 1,
  },
};
