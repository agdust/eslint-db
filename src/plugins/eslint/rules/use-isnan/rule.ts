import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "use-isnan",
  description: "Require calls to `isNaN()` when checking for `NaN`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/use-isnan",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 5,
    usefulness: 5,
    consensus: 5,
    reliability: 5,
  },
};
