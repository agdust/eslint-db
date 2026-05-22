import type { RuleData } from "../../../../../types.js";
import { eslintTypes } from "../../../../../types.js";

export const rule: RuleData = {
  name: "prefer-global/text-decoder",
  description: "enforce either `TextDecoder` or `require(\"util\").TextDecoder`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/text-decoder.md",
  validated: false,
  tags: [],
  rates: {
    simplicity: 4,
    usefulness: 2,
    consensus: 4,
    reliability: 4,
  },
};
