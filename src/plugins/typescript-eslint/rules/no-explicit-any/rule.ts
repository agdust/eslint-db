import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-explicit-any",
  description: "Disallow the `any` type",
  tags: [tags.type.bestPractice, tags.scope.typescript, tags.feature.type],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 5,
  controversiness: 3,
  recommended: true,
  docs: "https://typescript-eslint.io/rules/no-explicit-any",
};
