import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-await-to-then",
  description: "Prefer `await` to `then()`/`catch()`/`finally()` for reading Promise values.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/eslint-community/eslint-plugin-promise/blob/main/docs/rules/prefer-await-to-then.md",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 2,
    controversiness: 2,
    universality: 2,
  },
};
