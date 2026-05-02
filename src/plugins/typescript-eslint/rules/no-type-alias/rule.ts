import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-type-alias",
  description: "Disallow type aliases",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["@typescript-eslint/consistent-type-definitions"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/no-type-alias",
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
