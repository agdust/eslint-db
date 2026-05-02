import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "aria-activedescendant-has-tabindex",
  description: "Enforce elements with aria-activedescendant are tabbable.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/aria-activedescendant-has-tabindex.md",
  tags: [tags.category.a11y],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
