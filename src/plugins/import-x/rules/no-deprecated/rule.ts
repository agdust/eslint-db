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
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 4,
    usefulness: 4,
    controversiness: 1,
    universality: 3,
  },
};
