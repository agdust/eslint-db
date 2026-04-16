import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-useless-assertions",
  description: "disallow assertions that are known to always accept (or reject)",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-assertions.html",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
