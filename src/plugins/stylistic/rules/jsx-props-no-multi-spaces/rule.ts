import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-props-no-multi-spaces",
  description: "Disallow multiple spaces between inline JSX props. Deprecated, use `no-multi-spaces` rule instead.",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["no-multi-spaces"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.style/rules/jsx-props-no-multi-spaces",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 3,
    reliability: 5,
  },
};
