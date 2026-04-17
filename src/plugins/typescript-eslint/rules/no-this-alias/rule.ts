import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-this-alias",
  description: "Disallow aliasing `this`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-this-alias",
  tags: [],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
