import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "curly",
  description: "Enforce consistent brace style for all control statements",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/curly",
  tags: [tags.type.style],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 3,
    universality: null,
  },
};
