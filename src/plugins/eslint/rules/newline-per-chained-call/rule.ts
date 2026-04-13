import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "newline-per-chained-call",
  description: "Require a newline after each call in a method chain",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["newline-per-chained-call"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/newline-per-chained-call",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
