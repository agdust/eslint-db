import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "consistent-type-assertions",
  description: "Enforce consistent usage of type assertions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.stylistic,
  docs: "https://typescript-eslint.io/rules/consistent-type-assertions",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
