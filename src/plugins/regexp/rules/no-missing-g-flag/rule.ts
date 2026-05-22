import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-missing-g-flag",
  description: "disallow missing `g` flag in patterns used in `String#matchAll` and `String#replaceAll`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-missing-g-flag.html",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
