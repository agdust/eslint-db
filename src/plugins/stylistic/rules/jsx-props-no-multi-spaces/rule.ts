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
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 3,
    universality: 1,
  },
};
