import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "set-state-in-effect",
  description: "Validates against calling setState synchronously in an effect, which can lead to re-renders that degrade performance",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 3,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
