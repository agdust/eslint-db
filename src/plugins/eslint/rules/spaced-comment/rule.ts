import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "spaced-comment",
  description: "Enforce consistent spacing after the `//` or `/*` in a comment",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["spaced-comment"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/spaced-comment",
  tags: [tags.category.style],
  rates: {
    complexity: 2,
    usefulness: 1,
    controversiness: 2,
    universality: 2,
  },
};
