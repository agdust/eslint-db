import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-implied-eval",
  description: "Disallow the use of `eval()`-like functions",
  tags: [tags.type.security, tags.scope.typescript],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: true,
  complexity: 2,
  usefulness: 4,
  controversiness: 1,
  recommended: true,
  docs: "https://typescript-eslint.io/rules/no-implied-eval",
};
