import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-debugger",
  description: "Disallow the use of `debugger`",
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-debugger",
  tags: [tags.type.error],
  complexity: 1,
  usefulness: 5,
  controversiness: 1,
};
