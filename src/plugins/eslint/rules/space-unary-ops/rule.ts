import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "space-unary-ops",
  description: "Enforce consistent spacing before or after unary operators",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["space-unary-ops"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/space-unary-ops",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
