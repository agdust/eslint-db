import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "isolated-functions",
  description: "Prevent usage of variables from outside the scope of isolated functions.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/isolated-functions.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 3,
    universality: 2,
  },
};
