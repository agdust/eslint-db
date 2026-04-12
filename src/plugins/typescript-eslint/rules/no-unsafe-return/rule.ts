import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-return",
  description: "Disallow returning a value with type `any` from a function",
  tags: [tags.type.error, tags.scope.typescript, tags.feature.type],
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: true,
  complexity: 3,
  usefulness: 4,
  controversiness: 2,
  recommended: true,
  docs: "https://typescript-eslint.io/rules/no-unsafe-return",
};
