import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "template-tag-spacing",
  description: "Require or disallow spacing between template tags and their literals",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["template-tag-spacing"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/template-tag-spacing",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
