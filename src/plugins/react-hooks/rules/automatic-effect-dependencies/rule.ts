import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "automatic-effect-dependencies",
  description: "Verifies that automatic effect dependencies are compiled if opted-in",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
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
