import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-whitespace-before-property",
  description: "Disallow whitespace before properties",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["no-whitespace-before-property"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-whitespace-before-property",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
