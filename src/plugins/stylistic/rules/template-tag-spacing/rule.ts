import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "template-tag-spacing",
  description: "Require or disallow spacing between template tags and their literals",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.style/rules/template-tag-spacing",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 5,
    usefulness: 1,
    consensus: 3,
    reliability: 5,
  },
};
