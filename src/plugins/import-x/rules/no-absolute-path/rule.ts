import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-absolute-path",
  description: "Forbid import of modules using absolute paths.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-absolute-path.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 2,
    universality: 1,
  },
};
