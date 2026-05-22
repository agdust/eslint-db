import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "catch-or-return",
  description: "Enforce the use of `catch()` on un-returned promises.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/eslint-community/eslint-plugin-promise/blob/main/docs/rules/catch-or-return.md",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 4,
    reliability: 4,
  },
};
