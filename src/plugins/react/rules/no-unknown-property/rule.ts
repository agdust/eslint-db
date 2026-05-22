import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unknown-property",
  description: "Disallow usage of unknown DOM property",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/no-unknown-property.md",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 4,
    reliability: 4,
  },
};
