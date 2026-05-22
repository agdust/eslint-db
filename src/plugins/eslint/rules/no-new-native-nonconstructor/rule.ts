import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-new-native-nonconstructor",
  description: "Disallow `new` operators with global non-constructor functions",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-new-native-nonconstructor",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 5,
    usefulness: 5,
    consensus: 5,
    reliability: 5,
  },
};
