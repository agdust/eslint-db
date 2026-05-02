import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-no-target-blank",
  description: "Disallow `target=\"_blank\"` attribute without `rel=\"noreferrer\"`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/jsx-no-target-blank.md",
  tags: [tags.category.security],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
