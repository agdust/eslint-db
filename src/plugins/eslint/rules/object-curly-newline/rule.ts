import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "object-curly-newline",
  description: "Enforce consistent line breaks after opening and before closing braces",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["object-curly-newline"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/object-curly-newline",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
