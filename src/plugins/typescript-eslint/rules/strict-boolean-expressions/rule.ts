import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "strict-boolean-expressions",
  description: "Disallow certain types in boolean expressions",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/strict-boolean-expressions",
  validated: false,
  tags: [tags.category.bestPractice, tags.scope.typescript],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 2,
    reliability: 2,
  },
};
