import type { RuleData } from "../../../../../types.js";
import { eslintTypes } from "../../../../../types.js";

export const rule: RuleData = {
  name: "prefer-global/url",
  description: "enforce either `URL` or `require(\"url\").URL`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/url.md",
  validated: false,
  tags: [],
  rates: {
    simplicity: 4,
    usefulness: 2,
    consensus: 4,
    reliability: 4,
  },
};
