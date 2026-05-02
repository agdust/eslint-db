import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-no-bind",
  description: "Disallow `.bind()` or arrow functions in JSX props",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/jsx-no-bind.md",
  tags: [tags.category.performance],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 1,
    universality: 2,
  },
};
