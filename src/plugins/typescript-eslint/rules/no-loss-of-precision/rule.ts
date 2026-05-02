import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-loss-of-precision",
  description: "Disallow literal numbers that lose precision",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: ["no-loss-of-precision"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/no-loss-of-precision",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
