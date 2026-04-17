import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-obj-calls",
  description: "Disallow calling global object properties as functions",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-obj-calls",
  tags: [],
  rates: {
    complexity: 1,
    usefulness: 5,
    controversiness: 1,
    universality: 1,
  },
};
