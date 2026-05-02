import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "order",
  description: "Enforce a convention in module import order.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/order.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 3,
    usefulness: 2,
    controversiness: 4,
    universality: 2,
  },
};
