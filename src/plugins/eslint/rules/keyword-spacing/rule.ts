import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "keyword-spacing",
  description: "Enforce consistent spacing before and after keywords",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["keyword-spacing"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/keyword-spacing",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
