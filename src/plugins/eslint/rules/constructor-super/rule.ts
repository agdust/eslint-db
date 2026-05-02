import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "constructor-super",
  description: "Require `super()` calls in constructors",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/constructor-super",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 1,
    universality: 1,
  },
};
