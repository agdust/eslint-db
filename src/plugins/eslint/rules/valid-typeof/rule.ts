import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "valid-typeof",
  description: "Enforce comparing `typeof` expressions against valid strings",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/valid-typeof",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 5,
    usefulness: 5,
    consensus: 5,
    reliability: 5,
  },
};
