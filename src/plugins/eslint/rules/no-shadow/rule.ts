import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-shadow",
  description: "Disallow variable declarations from shadowing variables declared in the outer scope",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-shadow",
  tags: [tags.type.error, tags.feature.variable],
  complexity: 3,
  usefulness: 4,
  controversiness: 2,
};
