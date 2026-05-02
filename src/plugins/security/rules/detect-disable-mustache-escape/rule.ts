import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "detect-disable-mustache-escape",
  description: "Detects \"object.escapeMarkup = false\", which can be used with some template engines to disable escaping of HTML entities.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-disable-mustache-escape.md",
  tags: [tags.category.security],
  rates: {
    complexity: 1,
    usefulness: 5,
    controversiness: 1,
    universality: 1,
  },
};
