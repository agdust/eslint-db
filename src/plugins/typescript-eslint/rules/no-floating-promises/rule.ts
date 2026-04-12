import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-floating-promises",
  description: "Require Promise-like statements to be handled appropriately",
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-floating-promises",
  tags: [tags.type.error, tags.scope.typescript, tags.feature.async],
  complexity: 3,
  usefulness: 5,
  controversiness: 1,
};
