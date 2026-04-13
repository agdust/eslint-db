import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-implied-eval",
  description: "Disallow the use of `eval()`-like methods",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-implied-eval",
  tags: [tags.type.security],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: null,
  },
};
