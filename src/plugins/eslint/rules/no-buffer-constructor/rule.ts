import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-buffer-constructor",
  description: "Disallow use of the `Buffer()` constructor",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: ["no-deprecated-api"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-buffer-constructor",
  tags: [tags.category.error, tags.category.security],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: 1,
  },
};
