import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unresolved",
  description: "Ensure imports point to a file/module that can be resolved.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-unresolved.md",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 2,
    usefulness: 5,
    consensus: 5,
    reliability: 3,
  },
};
