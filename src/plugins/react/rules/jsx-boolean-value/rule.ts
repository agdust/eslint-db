import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-boolean-value",
  description: "Enforce boolean attributes notation in JSX",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/jsx-boolean-value.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
