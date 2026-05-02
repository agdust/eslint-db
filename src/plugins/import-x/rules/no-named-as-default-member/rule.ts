import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-named-as-default-member",
  description: "Forbid use of exported name as property of default export.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-named-as-default-member.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 1,
    universality: 2,
  },
};
