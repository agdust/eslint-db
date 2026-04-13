import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "one-var-declaration-per-line",
  description: "Require or disallow newlines around variable declarations",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["one-var-declaration-per-line"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/one-var-declaration-per-line",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
