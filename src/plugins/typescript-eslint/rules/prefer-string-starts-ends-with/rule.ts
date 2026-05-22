import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-string-starts-ends-with",
  description: "Enforce using `String#startsWith` and `String#endsWith` over other equivalent methods of checking substrings",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.stylistic,
  docs: "https://typescript-eslint.io/rules/prefer-string-starts-ends-with",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 4,
    usefulness: 2,
    consensus: 4,
    reliability: 5,
  },
};
