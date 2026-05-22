import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "consistent-type-imports",
  description: "Enforce consistent usage of type imports",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/consistent-type-imports",
  validated: false,
  tags: [tags.category.convention, tags.scope.typescript, tags.feature.import],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 3,
    reliability: 4,
  },
};
