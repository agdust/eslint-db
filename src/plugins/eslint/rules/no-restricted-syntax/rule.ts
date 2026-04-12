import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-restricted-syntax",
  description: "Disallow specified syntax",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-restricted-syntax",
  tags: [tags.type.bestPractice],
  complexity: 4,
  usefulness: 3,
  controversiness: 2,
};
