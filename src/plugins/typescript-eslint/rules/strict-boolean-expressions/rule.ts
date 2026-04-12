import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "strict-boolean-expressions",
  description: "Disallow certain types in boolean expressions",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/strict-boolean-expressions",
  tags: [tags.type.bestPractice, tags.scope.typescript],
  complexity: 4,
  usefulness: 3,
  controversiness: 4,
};
