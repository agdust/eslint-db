import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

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
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
