import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-empty-character-class",
  description: "Disallow empty character classes in regular expressions",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-empty-character-class",
  tags: [tags.category.error],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
