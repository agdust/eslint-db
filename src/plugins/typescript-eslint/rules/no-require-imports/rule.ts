import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-require-imports",
  description: "Disallow invocation of `require()`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-require-imports",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 3,
    controversiness: 2,
    universality: 1,
  },
};
