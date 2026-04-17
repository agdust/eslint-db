import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-declaration-merging",
  description: "Disallow unsafe declaration merging",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-unsafe-declaration-merging",
  tags: [],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 2,
    universality: 2,
  },
};
