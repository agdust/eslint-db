import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "eqeqeq",
  description: "Require the use of `===` and `!==`",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/eqeqeq",
  tags: [tags.type.bestPractice],
  complexity: 1,
  usefulness: 5,
  controversiness: 1,
};
