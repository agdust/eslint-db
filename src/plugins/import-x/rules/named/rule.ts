import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "named",
  description: "Ensure named imports correspond to a named export in the remote file.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/named.md",
  validated: false,
  tags: [tags.category.error],
  rates: {
    simplicity: 2,
    usefulness: 5,
    consensus: 5,
    reliability: 4,
  },
};
