import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "capitalized-calls",
  description: "Validates against calling capitalized functions/methods instead of using JSX",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "",
  tags: [],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
