import type { RuleData } from "../../../../../types.js";
import { sets, eslintTypes } from "../../../../../types.js";

export const rule: RuleData = {
  name: "no-unsupported-features/node-builtins",
  description: "disallow unsupported Node.js built-in APIs on the specified version",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-unsupported-features/node-builtins.md",
  validated: false,
  tags: [],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 4,
    reliability: 3,
  },
};
