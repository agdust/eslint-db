import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-sync",
  description: "Disallow synchronous methods",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["no-sync"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-sync",
  validated: false,
  tags: [tags.category.performance],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 3,
    reliability: 4,
  },
};
