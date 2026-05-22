import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-await-in-loop",
  description: "Disallow `await` inside of loops",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-await-in-loop",
  validated: false,
  tags: [tags.category.performance],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 3,
    reliability: 3,
  },
};
