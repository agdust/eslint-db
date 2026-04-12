import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-floating-promises",
  description: "Require Promise-like statements to be handled appropriately",
  tags: [tags.type.error, tags.scope.typescript, tags.feature.async],
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: true,
  complexity: 3,
  usefulness: 5,
  controversiness: 1,
  recommended: true,
  docs: "https://typescript-eslint.io/rules/no-floating-promises",
};
