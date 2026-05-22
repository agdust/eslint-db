import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-super-linear-backtracking",
  description: "disallow exponential and polynomial backtracking",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-super-linear-backtracking.html",
  validated: false,
  tags: [tags.category.performance, tags.category.security],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 3,
  },
};
