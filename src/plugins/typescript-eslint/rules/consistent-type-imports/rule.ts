import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "consistent-type-imports",
  description: "Enforce consistent usage of type imports",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/consistent-type-imports",
  tags: [tags.category.style, tags.scope.typescript, tags.feature.import],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 2,
    universality: null,
  },
};
