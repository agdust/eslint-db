import type { RuleData } from "../../../../../types.js";
import { eslintTypes } from "../../../../../types.js";

export const rule: RuleData = {
  name: "prefer-global/text-encoder",
  description: "enforce either `TextEncoder` or `require(\"util\").TextEncoder`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/text-encoder.md",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
