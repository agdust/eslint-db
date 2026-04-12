import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unused-vars",
  description: "Disallow unused variables",
  tags: [tags.type.error, tags.scope.typescript, tags.feature.variable],
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 5,
  controversiness: 1,
  recommended: true,
  docs: "https://typescript-eslint.io/rules/no-unused-vars",
};
