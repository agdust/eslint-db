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
  validated: false,
  tags: [tags.category.performance],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 5,
    reliability: 4,
  },
};
