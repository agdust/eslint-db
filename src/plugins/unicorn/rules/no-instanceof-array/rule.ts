import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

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
  validated: false,
  tags: [tags.category.error, tags.feature.array],
  rates: {
    simplicity: 5,
    usefulness: 4,
    consensus: 5,
    reliability: 5,
  },
};
