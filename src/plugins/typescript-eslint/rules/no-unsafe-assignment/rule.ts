import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-assignment",
  description: "Disallow assigning a value with type `any` to variables and properties",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-unsafe-assignment",
  validated: false,
  tags: [tags.category.bugPrevention, tags.scope.typescript, tags.feature.type],
  rates: {
    simplicity: 3,
    usefulness: 5,
    consensus: 5,
    reliability: 4,
  },
};
