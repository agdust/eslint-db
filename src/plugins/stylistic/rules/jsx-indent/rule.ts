import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-indent",
  description: "Enforce JSX indentation. Deprecated, use `indent` rule instead.",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["indent"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.style/rules/jsx-indent",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 4,
    usefulness: 1,
    consensus: 3,
    reliability: 5,
  },
};
