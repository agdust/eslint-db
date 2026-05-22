import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "detect-child-process",
  description: "Detects instances of \"child_process\" & non-literal \"exec()\" calls.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-child-process.md",
  validated: false,
  tags: [tags.category.security],
  rates: {
    simplicity: 5,
    usefulness: 4,
    consensus: 5,
    reliability: 3,
  },
};
