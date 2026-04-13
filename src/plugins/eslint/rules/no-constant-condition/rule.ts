import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-constant-condition",
  description: "Disallow constant expressions in conditions",
  type: "problem",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-constant-condition",
  tags: [tags.type.error],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: null,
  },
};
