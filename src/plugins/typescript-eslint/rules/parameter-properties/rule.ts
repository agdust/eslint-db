import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "parameter-properties",
  description: "Require or disallow parameter properties in class constructors",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/parameter-properties",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
