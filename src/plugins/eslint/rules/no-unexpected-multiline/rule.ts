import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unexpected-multiline",
  description: "Disallow confusing multiline expressions",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-unexpected-multiline",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
