import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-template",
  description: "Require template literals instead of string concatenation",
  tags: [tags.type.style, tags.feature.string],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 3,
  controversiness: 2,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/prefer-template",
};
