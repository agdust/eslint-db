import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "valid-v-bind-sync",
  description: "enforce valid `.sync` modifier on `v-bind` directives",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/valid-v-bind-sync.html",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 5,
    reliability: 5,
  },
};
