import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-restricted-syntax",
  description: "Disallow specified syntax",
  tags: [tags.type.bestPractice],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 4,
  usefulness: 3,
  controversiness: 2,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/no-restricted-syntax",
};
