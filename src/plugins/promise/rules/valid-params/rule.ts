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
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 4,
    reliability: 4,
  },
};
