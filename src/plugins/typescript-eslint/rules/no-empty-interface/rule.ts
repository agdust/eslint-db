import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-empty-interface",
  description: "Disallow the declaration of empty interfaces",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["@typescript-eslint/no-empty-object-type"],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/no-empty-interface",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 1,
    universality: 1,
  },
};
