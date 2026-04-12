import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-else-return",
  description: "Disallow `else` blocks after `return` statements in `if` statements",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-else-return",
  tags: [tags.type.bestPractice],
  complexity: 1,
  usefulness: 3,
  controversiness: 3,
};
