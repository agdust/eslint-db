import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-unused-modules",
  description: "Forbid modules without exports, or exports without matching import in another module.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-unused-modules.md",
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 2,
    usefulness: 3,
    consensus: 4,
    reliability: 2,
  },
};
