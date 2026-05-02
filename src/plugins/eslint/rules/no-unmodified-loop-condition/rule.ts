import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unmodified-loop-condition",
  description: "Disallow unmodified loop conditions",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-unmodified-loop-condition",
  tags: [tags.category.error],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 1,
    universality: 3,
  },
};
