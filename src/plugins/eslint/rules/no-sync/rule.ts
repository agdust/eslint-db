import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-sync",
  description: "Disallow synchronous methods",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["no-sync"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-sync",
  tags: [tags.category.performance],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 3,
    universality: 2,
  },
};
