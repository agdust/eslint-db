import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "label-has-for",
  description: "Enforce that `<label>` elements have the `htmlFor` prop.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["label-has-associated-control"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/label-has-for.md",
  tags: [tags.category.a11y],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
