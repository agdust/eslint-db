import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "max-dependencies",
  description: "Enforce the maximum number of dependencies a module can have.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/max-dependencies.md",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 5,
    usefulness: 2,
    consensus: 3,
    reliability: 3,
  },
};
