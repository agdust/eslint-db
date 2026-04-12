import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-constant-condition",
  description: "Disallow constant expressions in conditions",
  tags: [tags.type.error],
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 4,
  controversiness: 1,
  recommended: true,
  docs: "https://eslint.org/docs/latest/rules/no-constant-condition",
};
