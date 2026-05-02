import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "newline-after-import",
  description: "Enforce a newline after import statements.",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/newline-after-import.md",
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 2,
    universality: 1,
  },
};
