import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unnecessary-condition",
  description: "Disallow conditionals where the type is always truthy or always falsy",
  tags: [tags.type.bestPractice, tags.scope.typescript],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: true,
  complexity: 3,
  usefulness: 4,
  controversiness: 2,
  recommended: "strict",
  docs: "https://typescript-eslint.io/rules/no-unnecessary-condition",
};
