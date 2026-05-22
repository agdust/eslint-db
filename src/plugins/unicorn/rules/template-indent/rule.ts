import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "template-indent",
  description: "Fix whitespace-insensitive template indentation.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/template-indent.md",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 4,
    usefulness: 1,
    consensus: 3,
    reliability: 4,
  },
};
