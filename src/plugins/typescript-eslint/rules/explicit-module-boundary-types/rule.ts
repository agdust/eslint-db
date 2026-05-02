import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "explicit-module-boundary-types",
  description: "Require explicit return and argument types on exported functions' and classes' public class methods",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/explicit-module-boundary-types",
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 3,
    usefulness: 3,
    controversiness: 4,
    universality: 3,
  },
};
