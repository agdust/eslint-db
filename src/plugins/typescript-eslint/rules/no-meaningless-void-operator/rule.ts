import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-meaningless-void-operator",
  description: "Disallow the `void` operator except when used to discard a value",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.strict,
  docs: "https://typescript-eslint.io/rules/no-meaningless-void-operator",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
