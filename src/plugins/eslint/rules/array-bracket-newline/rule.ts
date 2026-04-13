import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "array-bracket-newline",
  description: "Enforce linebreaks after opening and before closing array brackets",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["array-bracket-newline"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/array-bracket-newline",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
