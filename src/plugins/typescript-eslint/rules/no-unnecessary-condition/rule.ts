import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unnecessary-condition",
  description: "Disallow conditionals where the type is always truthy or always falsy",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.strict,
  docs: "https://typescript-eslint.io/rules/no-unnecessary-condition",
  tags: [tags.category.bestPractice, tags.scope.typescript],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 2,
    universality: null,
  },
};
