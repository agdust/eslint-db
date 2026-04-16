import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "first-attribute-linebreak",
  description: "enforce the location of first attribute",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/first-attribute-linebreak.html",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
