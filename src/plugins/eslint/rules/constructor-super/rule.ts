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
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 4,
    usefulness: 5,
    consensus: 5,
    reliability: 5,
  },
};
