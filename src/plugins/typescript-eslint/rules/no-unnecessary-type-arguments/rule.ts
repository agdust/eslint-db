import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unnecessary-type-arguments",
  description: "Disallow type arguments that are equal to the default",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.strict,
  docs: "https://typescript-eslint.io/rules/no-unnecessary-type-arguments",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 3,
    usefulness: 2,
    consensus: 4,
    reliability: 4,
  },
};
