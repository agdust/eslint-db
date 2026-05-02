import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "indent",
  description: "Enforce consistent indentation",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.style/rules/indent",
  tags: [tags.category.style],
  rates: {
    complexity: 3,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
