import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "detect-eval-with-expression",
  description: "Detects \"eval(variable)\" which can allow an attacker to run arbitrary code inside your process.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-eval-with-expression.md",
  tags: [tags.category.security],
  rates: {
    complexity: 1,
    usefulness: 5,
    controversiness: 1,
    universality: 2,
  },
};
