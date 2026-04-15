import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-instanceof-array",
  description: "Replaced by `unicorn/no-instanceof-builtins` which covers more cases.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["unicorn/no-instanceof-builtins"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/deleted-and-deprecated-rules.md#no-instanceof-array",
  tags: [tags.category.error, tags.feature.array],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: null,
  },
};
