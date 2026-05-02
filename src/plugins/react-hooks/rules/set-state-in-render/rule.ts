import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "set-state-in-render",
  description: "Validates against setting state during render, which can trigger additional renders and potential infinite render loops",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "",
  tags: [tags.category.error],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
