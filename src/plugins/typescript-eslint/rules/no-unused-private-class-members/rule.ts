import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unused-private-class-members",
  description: "Disallow unused private class members",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/no-unused-private-class-members",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
