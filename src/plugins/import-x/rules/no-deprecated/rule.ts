import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-deprecated",
  description: "Forbid imported names marked with `@deprecated` documentation tag.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-deprecated.md",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 2,
    usefulness: 4,
    consensus: 5,
    reliability: 3,
  },
};
