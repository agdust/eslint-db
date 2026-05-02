import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-no-leaked-render",
  description: "Disallow problematic leaked values from being rendered",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/jsx-no-leaked-render.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 1,
    universality: 2,
  },
};
