import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "restrict-template-expressions",
  description: "Enforce template literal expressions to be of `string` type",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/restrict-template-expressions",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 3,
    universality: 3,
  },
};
