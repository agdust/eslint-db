import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "scope",
  description: "Enforce `scope` prop is only used on `<th>` elements.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/scope.md",
  tags: [tags.category.a11y],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
