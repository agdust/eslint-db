import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-empty-pattern",
  description: "Disallow empty destructuring patterns",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-empty-pattern",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 5,
    usefulness: 4,
    consensus: 5,
    reliability: 5,
  },
};
