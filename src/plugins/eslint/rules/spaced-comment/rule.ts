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
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 4,
    usefulness: 1,
    consensus: 4,
    reliability: 4,
  },
};
