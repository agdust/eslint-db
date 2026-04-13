import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "rest-spread-spacing",
  description: "Enforce spacing between rest and spread operators and their expressions",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["rest-spread-spacing"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/rest-spread-spacing",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
