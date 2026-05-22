import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-did-mount-set-state",
  description: "Disallow usage of setState in componentDidMount",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/no-did-mount-set-state.md",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
