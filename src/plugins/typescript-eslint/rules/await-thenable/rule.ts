import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "await-thenable",
  description: "Disallow awaiting a value that is not a Thenable",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: true,
  belongsToSet: sets.recommended,
  docs: "https://typescript-eslint.io/rules/await-thenable",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 3,
    usefulness: 4,
    consensus: 5,
    reliability: 5,
  },
};
