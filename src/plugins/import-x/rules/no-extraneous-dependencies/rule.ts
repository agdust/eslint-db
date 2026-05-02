import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-extraneous-dependencies",
  description: "Forbid the use of extraneous packages.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-extraneous-dependencies.md",
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 1,
    universality: 3,
  },
};
