import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "require-module-specifiers",
  description: "Require non-empty specifier list in import and export statements.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/require-module-specifiers.md",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 3,
    reliability: 4,
  },
};
