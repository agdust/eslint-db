import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-noninteractive-tabindex",
  description: "`tabIndex` should only be declared on interactive elements.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-noninteractive-tabindex.md",
  validated: false,
  tags: [tags.category.a11y],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 4,
    reliability: 3,
  },
};
