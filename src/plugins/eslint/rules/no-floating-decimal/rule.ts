import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-floating-decimal",
  description: "Disallow leading or trailing decimal points in numeric literals",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["no-floating-decimal"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-floating-decimal",
  tags: [tags.category.style],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
