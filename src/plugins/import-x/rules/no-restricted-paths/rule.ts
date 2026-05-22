import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-restricted-paths",
  description: "Enforce which files can be imported in a given folder.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-restricted-paths.md",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 5,
  },
};
