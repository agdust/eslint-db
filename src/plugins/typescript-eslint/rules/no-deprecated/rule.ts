import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-deprecated",
  description: "Disallow using code marked as `@deprecated`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.strict,
  docs: "https://typescript-eslint.io/rules/no-deprecated",
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
