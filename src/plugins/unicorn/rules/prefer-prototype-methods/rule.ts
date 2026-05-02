import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-prototype-methods",
  description: "Prefer borrowing methods from the prototype instead of the instance.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/prefer-prototype-methods.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 2,
    universality: 1,
  },
};
