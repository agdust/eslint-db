import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "multiline-ternary",
  description: "Enforce newlines between operands of ternary expressions",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["multiline-ternary"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/multiline-ternary",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
