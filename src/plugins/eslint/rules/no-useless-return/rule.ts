import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-useless-return",
  description: "Disallow redundant return statements",
  tags: [tags.type.bestPractice],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 3,
  controversiness: 1,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/no-useless-return",
};
