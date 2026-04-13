import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "function-call-argument-newline",
  description: "Enforce line breaks between arguments of a function call",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["function-call-argument-newline"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/function-call-argument-newline",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
