import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-empty",
  description: "Disallow empty block statements",
  tags: [tags.type.error],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: true,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 4,
  controversiness: 1,
  recommended: true,
  docs: "https://eslint.org/docs/latest/rules/no-empty",
};
