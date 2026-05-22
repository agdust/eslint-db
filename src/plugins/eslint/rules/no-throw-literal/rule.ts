import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-throw-literal",
  description: "Disallow throwing literals as exceptions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-throw-literal",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 5,
    reliability: 4,
  },
};
