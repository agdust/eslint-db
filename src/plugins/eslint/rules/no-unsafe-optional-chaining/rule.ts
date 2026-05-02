import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-optional-chaining",
  description: "Disallow use of optional chaining in contexts where the `undefined` value is not allowed",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-unsafe-optional-chaining",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 1,
    universality: 1,
  },
};
