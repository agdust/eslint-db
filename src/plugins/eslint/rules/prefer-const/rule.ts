import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-const",
  description: "Require `const` declarations for variables that are never reassigned after declared",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/prefer-const",
  tags: [tags.type.bestPractice, tags.feature.variable],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 2,
    universality: null,
  },
};
