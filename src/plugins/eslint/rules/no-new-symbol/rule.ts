import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-new-symbol",
  description: "Disallow `new` operators with the `Symbol` object",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: ["no-new-native-nonconstructor"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-new-symbol",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
