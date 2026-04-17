import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "comma-spacing",
  description: "Enforce consistent spacing before and after commas",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["comma-spacing"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/comma-spacing",
  tags: [],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
