import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-document-cookie",
  description: "Do not use `document.cookie` directly.",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/no-document-cookie.md",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
