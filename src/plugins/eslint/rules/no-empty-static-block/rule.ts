import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-empty-static-block",
  description: "Disallow empty static blocks",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-empty-static-block",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 1,
    universality: 1,
  },
};
