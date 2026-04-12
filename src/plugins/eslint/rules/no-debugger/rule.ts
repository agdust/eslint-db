import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-debugger",
  description: "Disallow the use of `debugger`",
  tags: [tags.type.error],
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 5,
  controversiness: 1,
  recommended: true,
  docs: "https://eslint.org/docs/latest/rules/no-debugger",
};
