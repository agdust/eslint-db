import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-loop-func",
  description: "Disallow function declarations that contain unsafe references inside loop statements",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-loop-func",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 3,
    usefulness: 4,
    consensus: 5,
    reliability: 4,
  },
};
