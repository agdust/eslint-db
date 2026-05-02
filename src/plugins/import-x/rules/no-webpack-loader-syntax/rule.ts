import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-webpack-loader-syntax",
  description: "Forbid webpack loader syntax in imports.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-webpack-loader-syntax.md",
  tags: [tags.category.error],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 1,
    universality: 1,
  },
};
