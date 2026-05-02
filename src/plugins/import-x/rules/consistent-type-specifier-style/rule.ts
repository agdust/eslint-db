import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "consistent-type-specifier-style",
  description: "Enforce or ban the use of inline type-only markers for named imports.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/consistent-type-specifier-style.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 3,
    universality: 1,
  },
};
