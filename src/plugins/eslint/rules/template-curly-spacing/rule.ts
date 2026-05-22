import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "template-curly-spacing",
  description: "Require or disallow spacing around embedded expressions of template strings",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["template-curly-spacing"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/template-curly-spacing",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 5,
    usefulness: 1,
    consensus: 3,
    reliability: 5,
  },
};
