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
  tags: [tags.category.error],
  rates: {
    complexity: 4,
    usefulness: 5,
    controversiness: 1,
    universality: 2,
  },
};
