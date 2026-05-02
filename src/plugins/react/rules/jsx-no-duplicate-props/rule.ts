import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-no-duplicate-props",
  description: "Disallow duplicate properties in JSX",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/jsx-no-duplicate-props.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 1,
    universality: 2,
  },
};
