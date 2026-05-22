import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-ex-assign",
  description: "Disallow reassigning exceptions in `catch` clauses",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-ex-assign",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 5,
    usefulness: 4,
    consensus: 5,
    reliability: 5,
  },
};
