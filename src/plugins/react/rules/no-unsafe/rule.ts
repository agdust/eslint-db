import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe",
  description: "Disallow usage of unsafe lifecycle methods",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/no-unsafe.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 2,
    universality: 2,
  },
};
