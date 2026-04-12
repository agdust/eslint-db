import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-explicit-any",
  description: "Disallow the `any` type",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-explicit-any",
  tags: [tags.type.bestPractice, tags.scope.typescript, tags.feature.type],
  complexity: 2,
  usefulness: 5,
  controversiness: 3,
};
