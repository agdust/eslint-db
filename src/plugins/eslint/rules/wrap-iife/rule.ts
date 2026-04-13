import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "wrap-iife",
  description: "Require parentheses around immediate `function` invocations",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["wrap-iife"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/wrap-iife",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
