import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "detect-possible-timing-attacks",
  description: "Detects insecure comparisons (`==`, `!=`, `!==` and `===`), which check input sequentially.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-possible-timing-attacks.md",
  validated: false,
  tags: [tags.category.security],
  rates: {
    simplicity: 4,
    usefulness: 4,
    consensus: 5,
    reliability: 2,
  },
};
