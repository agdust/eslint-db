import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-redeclare",
  description: "Disallow variable redeclaration",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-redeclare",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
