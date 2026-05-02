import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "detect-unsafe-regex",
  description: "Detects potentially unsafe regular expressions, which may take a very long time to run, blocking the event loop.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-unsafe-regex.md",
  tags: [tags.category.security],
  rates: {
    complexity: 3,
    usefulness: 5,
    controversiness: 1,
    universality: 2,
  },
};
