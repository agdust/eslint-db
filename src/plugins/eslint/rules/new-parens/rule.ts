import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "new-parens",
  description:
    "Enforce or disallow parentheses when invoking a constructor with no arguments",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["new-parens"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/new-parens",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
