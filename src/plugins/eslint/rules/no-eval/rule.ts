import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-eval",
  description: "Disallow the use of `eval()`",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-eval",
  tags: [tags.type.security],
  rates: {
    complexity: 1,
    usefulness: 5,
    controversiness: 1,
    universality: null,
  },
};
