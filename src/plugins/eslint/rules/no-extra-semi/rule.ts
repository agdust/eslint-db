import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-extra-semi",
  description: "Disallow unnecessary semicolons",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["no-extra-semi"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-extra-semi",
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 1,
    universality: 1,
  },
};
