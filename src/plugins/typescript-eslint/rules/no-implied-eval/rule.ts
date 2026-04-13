import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-implied-eval",
  description: "Disallow the use of `eval()`-like functions",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-implied-eval",
  tags: [tags.type.security, tags.scope.typescript],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: null,
  },
};
