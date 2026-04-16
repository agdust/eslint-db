import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-sort-props",
  description: "Enforce props alphabetical sorting",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["sort-jsx-props"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.style/rules/jsx-sort-props",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
