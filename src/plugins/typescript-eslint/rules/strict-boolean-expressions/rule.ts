import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "strict-boolean-expressions",
  description: "Disallow certain types in boolean expressions",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/strict-boolean-expressions",
  tags: [tags.type.bestPractice, tags.scope.typescript],
  rates: {
    complexity: 4,
    usefulness: 3,
    controversiness: 4,
    universality: null,
  },
};
