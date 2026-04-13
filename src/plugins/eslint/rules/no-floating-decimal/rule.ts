import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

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
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
