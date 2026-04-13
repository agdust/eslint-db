import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-var-requires",
  description: "Disallow `require` statements except in import statements",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: ["@typescript-eslint/no-require-imports"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/no-var-requires",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
