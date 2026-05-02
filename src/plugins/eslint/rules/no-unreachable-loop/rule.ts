import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unreachable-loop",
  description: "Disallow loops with a body that allows only one iteration",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-unreachable-loop",
  tags: [tags.category.error],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
