import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-trailing-spaces",
  description: "Disallow trailing whitespace at the end of lines",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["no-trailing-spaces"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-trailing-spaces",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
