import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "complexity",
  description: "Enforce a maximum cyclomatic complexity allowed in a program",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/complexity",
  tags: [],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 3,
    universality: 3,
  },
};
