import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "eqeqeq",
  description: "Require the use of `===` and `!==`",
  tags: [tags.type.bestPractice],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: true,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 5,
  controversiness: 1,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/eqeqeq",
};
