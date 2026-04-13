import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-console",
  description: "Disallow the use of `console`",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-console",
  tags: [tags.type.bestPractice],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 3,
    universality: null,
  },
};
