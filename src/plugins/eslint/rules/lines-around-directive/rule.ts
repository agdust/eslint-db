import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "lines-around-directive",
  description: "Require or disallow newlines around directives",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["padding-line-between-statements"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/lines-around-directive",
  tags: [],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
