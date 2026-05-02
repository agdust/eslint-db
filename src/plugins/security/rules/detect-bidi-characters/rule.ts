import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "detect-bidi-characters",
  description: "Detects trojan source attacks that employ unicode bidi attacks to inject malicious code.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-bidi-characters.md",
  tags: [tags.category.security],
  rates: {
    complexity: 1,
    usefulness: 5,
    controversiness: 1,
    universality: 1,
  },
};
