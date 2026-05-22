import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "default",
  description: "Ensure a default export is present, given a default import.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/default.md",
  validated: true,
  tags: [tags.category.error],
  rates: {
    simplicity: 2,
    usefulness: 4,
    consensus: 5,
    reliability: 4,
  },
};
