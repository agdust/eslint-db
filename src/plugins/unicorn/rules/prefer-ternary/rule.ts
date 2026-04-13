import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-ternary",
  description: "Prefer ternary expressions over simple `if-else` statements.",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/prefer-ternary.md",
  tags: [tags.type.style],
  rates: {
    complexity: 2,
    usefulness: 2,
    controversiness: 5,
    universality: null,
  },
};
