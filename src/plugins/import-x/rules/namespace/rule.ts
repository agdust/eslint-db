import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "namespace",
  description: "Ensure imported namespaces contain dereferenced properties as they are dereferenced.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/namespace.md",
  tags: [tags.category.error],
  rates: {
    complexity: 4,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
