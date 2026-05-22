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
  validated: true,
  tags: [tags.category.error],
  rates: {
    simplicity: 3,
    usefulness: 5,
    consensus: 5,
    reliability: 5,
  },
};
