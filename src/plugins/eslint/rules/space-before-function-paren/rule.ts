import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "space-before-function-paren",
  description: "Enforce consistent spacing before `function` definition opening parenthesis",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["space-before-function-paren"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/space-before-function-paren",
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
