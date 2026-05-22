import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "singleline-html-element-content-newline",
  description: "require a line break before and after the contents of a singleline element",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/singleline-html-element-content-newline.html",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 4,
    usefulness: 1,
    consensus: 3,
    reliability: 5,
  },
};
