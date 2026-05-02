import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-octal-escape",
  description: "Disallow octal escape sequences in string literals",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-octal-escape",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
