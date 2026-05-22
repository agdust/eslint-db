import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "max-params",
  description: "Enforce a maximum number of parameters in function definitions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/max-params",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 3,
    reliability: 3,
  },
};
