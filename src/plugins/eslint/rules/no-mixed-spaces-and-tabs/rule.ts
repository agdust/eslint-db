import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-mixed-spaces-and-tabs",
  description: "Disallow mixed spaces and tabs for indentation",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["no-mixed-spaces-and-tabs"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-mixed-spaces-and-tabs",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
