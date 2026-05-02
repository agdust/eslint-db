import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-adjacent-inline-elements",
  description: "Disallow adjacent inline elements not separated by whitespace.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/no-adjacent-inline-elements.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 1,
    controversiness: 2,
    universality: 2,
  },
};
