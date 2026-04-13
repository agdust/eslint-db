import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "space-in-parens",
  description: "Enforce consistent spacing inside parentheses",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["space-in-parens"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/space-in-parens",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
