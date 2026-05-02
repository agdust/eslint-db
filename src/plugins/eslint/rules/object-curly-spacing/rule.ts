import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "object-curly-spacing",
  description: "Enforce consistent spacing inside braces",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["object-curly-spacing"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/object-curly-spacing",
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
