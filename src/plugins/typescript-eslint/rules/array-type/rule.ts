import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "array-type",
  description: "Require consistently using either `T[]` or `Array<T>` for arrays",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.stylistic,
  docs: "https://typescript-eslint.io/rules/array-type",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
