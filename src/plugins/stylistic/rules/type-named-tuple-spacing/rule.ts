import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "type-named-tuple-spacing",
  description: "Expect space before the type declaration in the named tuple",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.style/rules/type-named-tuple-spacing",
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
