import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-async-in-computed-properties",
  description: "disallow asynchronous actions in computed properties",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-async-in-computed-properties.html",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 4,
    usefulness: 5,
    consensus: 5,
    reliability: 4,
  },
};
