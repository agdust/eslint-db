import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "id-blacklist",
  description: "Disallow specified identifiers",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["id-denylist"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/id-blacklist",
  tags: [tags.category.convention],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 3,
    universality: 1,
  },
};
