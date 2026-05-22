import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "detect-object-injection",
  description: "Detects \"variable[key]\" as a left- or right-hand assignment operand.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-object-injection.md",
  validated: false,
  tags: [tags.category.security],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 5,
    reliability: 1,
  },
};
