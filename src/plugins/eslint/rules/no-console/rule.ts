import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-console",
  description: "Disallow the use of `console`",
  tags: [tags.type.bestPractice],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 3,
  controversiness: 3,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/no-console",
};
