import type { RuleData } from "../../../../../types.js";
import { eslintTypes } from "../../../../../types.js";

export const rule: RuleData = {
  name: "prefer-promises/dns",
  description: "enforce `require(\"dns\").promises`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-promises/dns.md",
  tags: [],
  rates: {
    complexity: 2,
    usefulness: 2,
    controversiness: 2,
    universality: 2,
  },
};
