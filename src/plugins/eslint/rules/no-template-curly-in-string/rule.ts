import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-template-curly-in-string",
  description: "Disallow template literal placeholder syntax in regular strings",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-template-curly-in-string",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
