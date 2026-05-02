import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-var-requires",
  description: "Disallow `require` statements except in import statements",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: ["@typescript-eslint/no-require-imports"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/no-var-requires",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 2,
    universality: 1,
  },
};
