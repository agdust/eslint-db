import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "export",
  description: "Forbid any invalid exports, i.e. re-export of the same name.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/export.md",
  tags: [tags.category.error],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
