import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-const",
  description: "Require `const` declarations for variables that are never reassigned after declared",
  tags: [tags.type.bestPractice, tags.feature.variable],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 4,
  controversiness: 2,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/prefer-const",
};
