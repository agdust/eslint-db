import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "class-literal-property-style",
  description: "Enforce that literals on classes are exposed in a consistent style",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.stylistic,
  docs: "https://typescript-eslint.io/rules/class-literal-property-style",
  validated: false,
  tags: [tags.category.convention],
  rates: {
    simplicity: 5,
    usefulness: 2,
    consensus: 3,
    reliability: 4,
  },
};
