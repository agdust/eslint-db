import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-template",
  description: "Require template literals instead of string concatenation",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/prefer-template",
  tags: [tags.type.style, tags.feature.string],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 2,
    universality: null,
  },
};
