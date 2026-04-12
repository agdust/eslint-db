import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-instanceof-array",
  description: "Replaced by `unicorn/no-instanceof-builtins` which covers more cases.",
  tags: [tags.type.error, tags.feature.array],
  type: "suggestion",
  deprecated: true,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 4,
  controversiness: 1,
  recommended: false,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/deprecated-rules.md#no-instanceof-array",
};
