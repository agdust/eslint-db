import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "max-lines",
  description: "Enforce a maximum number of lines per file",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/max-lines",
  tags: [],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 3,
    universality: 3,
  },
};
