import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-misused-promises",
  description: "Disallow Promises in places not designed to handle them",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-misused-promises",
  tags: [tags.category.bugPrevention, tags.scope.typescript, tags.feature.async],
  rates: {
    complexity: 4,
    usefulness: 5,
    controversiness: 1,
    universality: 2,
  },
};
