import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "lines-between-class-members",
  description: "Require or disallow an empty line between class members",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["lines-between-class-members"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/lines-between-class-members",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
