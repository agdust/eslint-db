import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "error-boundaries",
  description: "Validates usage of error boundaries instead of try/catch for errors in child components",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
