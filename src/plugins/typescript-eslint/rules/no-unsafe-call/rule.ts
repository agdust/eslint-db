import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-call",
  description: "Disallow calling a value with type `any`",
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-unsafe-call",
  tags: [tags.type.error, tags.scope.typescript, tags.feature.type],
  complexity: 3,
  usefulness: 4,
  controversiness: 2,
};
