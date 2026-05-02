import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-duplicate-imports",
  description: "Disallow duplicate module imports",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-duplicate-imports",
  tags: [tags.category.convention, tags.feature.import],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 1,
  },
};
