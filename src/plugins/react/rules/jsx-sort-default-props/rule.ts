import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-sort-default-props",
  description: "Enforce defaultProps declarations alphabetical sorting",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["sort-default-props"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/jsx-sort-default-props.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
