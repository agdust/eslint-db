import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-readonly-parameter-types",
  description: "Require function parameters to be typed as `readonly` to prevent accidental mutation of inputs",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/prefer-readonly-parameter-types",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
