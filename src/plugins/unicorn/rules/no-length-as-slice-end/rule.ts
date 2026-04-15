import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-length-as-slice-end",
  description: "Replaced by `unicorn/no-unnecessary-slice-end` which covers more cases.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["unicorn/no-unnecessary-slice-end"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/deleted-and-deprecated-rules.md#no-length-as-slice-end",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
