import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unsafe-call",
  description: "Disallow calling a value with type `any`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/no-unsafe-call",
  validated: false,
  tags: [tags.category.bugPrevention, tags.scope.typescript, tags.feature.type],
  rates: {
    simplicity: 3,
    usefulness: 5,
    consensus: 5,
    reliability: 4,
  },
};
