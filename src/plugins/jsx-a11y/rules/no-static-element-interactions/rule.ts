import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-static-element-interactions",
  description: "Enforce that non-interactive, visible elements (such as `<div>`) that have click handlers use the role attribute.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-static-element-interactions.md",
  validated: false,
  tags: [tags.category.a11y],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 4,
    reliability: 3,
  },
};
