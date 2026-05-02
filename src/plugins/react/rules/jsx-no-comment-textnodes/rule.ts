import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-no-comment-textnodes",
  description: "Disallow comments from being inserted as text nodes",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/jsx-no-comment-textnodes.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 1,
    universality: 2,
  },
};
