import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "detect-no-csrf-before-method-override",
  description: "Detects Express \"csrf\" middleware setup before \"method-override\" middleware.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-no-csrf-before-method-override.md",
  tags: [tags.category.security],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
