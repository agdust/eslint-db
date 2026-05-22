import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "id-denylist",
  description: "Disallow specified identifiers",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/id-denylist",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 5,
    usefulness: 2,
    consensus: 3,
    reliability: 5,
  },
};
