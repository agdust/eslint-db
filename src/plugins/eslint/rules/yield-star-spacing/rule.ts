import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "yield-star-spacing",
  description: "Require or disallow spacing around the `*` in `yield*` expressions",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["yield-star-spacing"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/yield-star-spacing",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
