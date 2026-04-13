import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "generator-star-spacing",
  description: "Enforce consistent spacing around `*` operators in generator functions",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["generator-star-spacing"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/generator-star-spacing",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
