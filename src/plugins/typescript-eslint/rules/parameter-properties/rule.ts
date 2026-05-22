import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "parameter-properties",
  description: "Require or disallow parameter properties in class constructors",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/parameter-properties",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 5,
    usefulness: 2,
    consensus: 3,
    reliability: 5,
  },
};
