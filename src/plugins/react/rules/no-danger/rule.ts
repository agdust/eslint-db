import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-danger",
  description: "Disallow usage of dangerous JSX properties",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/no-danger.md",
  validated: false,
  tags: [tags.category.security],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 5,
    reliability: 4,
  },
};
