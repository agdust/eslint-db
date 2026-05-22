import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unpublished-require",
  description: "disallow `require()` expressions which import private modules",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-unpublished-require.md",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 4,
    reliability: 4,
  },
};
