import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "implicit-arrow-linebreak",
  description: "Enforce the location of arrow function bodies",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["implicit-arrow-linebreak"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/implicit-arrow-linebreak",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
