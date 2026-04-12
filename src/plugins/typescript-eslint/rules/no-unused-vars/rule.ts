import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unused-vars",
  description: "Disallow unused variables",
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-unused-vars",
  tags: [tags.type.error, tags.scope.typescript, tags.feature.variable],
  complexity: 2,
  usefulness: 5,
  controversiness: 1,
};
