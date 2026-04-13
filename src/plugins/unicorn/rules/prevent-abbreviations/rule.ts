import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "prevent-abbreviations",
  description: "Prevent abbreviations.",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/prevent-abbreviations.md",
  tags: [tags.type.naming],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 5,
    universality: null,
  },
};
