import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "hooks",
  description: "Validates the rules of hooks",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "",
  tags: [tags.category.error],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
