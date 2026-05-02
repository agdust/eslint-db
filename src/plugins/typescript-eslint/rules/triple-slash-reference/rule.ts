import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "triple-slash-reference",
  description: "Disallow certain triple slash directives in favor of ES6-style import declarations",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/triple-slash-reference",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 1,
    universality: 1,
  },
};
