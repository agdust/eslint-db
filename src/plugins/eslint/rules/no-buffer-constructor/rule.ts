import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-buffer-constructor",
  description: "Disallow use of the `Buffer()` constructor",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: ["no-deprecated-api"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-buffer-constructor",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
