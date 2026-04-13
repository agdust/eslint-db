import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-mixed-requires",
  description: "Disallow `require` calls to be mixed with regular variable declarations",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["no-mixed-requires"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-mixed-requires",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
