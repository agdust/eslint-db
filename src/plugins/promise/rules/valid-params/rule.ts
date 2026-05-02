import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "valid-params",
  description: "Enforces the proper number of arguments are passed to Promise functions.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/eslint-community/eslint-plugin-promise/blob/main/docs/rules/valid-params.md",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 2,
    universality: 2,
  },
};
