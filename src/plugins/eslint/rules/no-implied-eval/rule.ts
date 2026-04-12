import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-implied-eval",
  description: "Disallow the use of `eval()`-like methods",
  tags: [tags.type.security],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 4,
  controversiness: 1,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/no-implied-eval",
};
