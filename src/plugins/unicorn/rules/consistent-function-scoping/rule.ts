import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "consistent-function-scoping",
  description: "Move function definitions to the highest possible scope.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/consistent-function-scoping.md",
  validated: false,
  tags: [tags.category.performance],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 3,
    reliability: 4,
  },
};
