import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "comma-dangle",
  description: "Require or disallow trailing commas",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["comma-dangle"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/comma-dangle",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 5,
    usefulness: 1,
    consensus: 3,
    reliability: 5,
  },
};
