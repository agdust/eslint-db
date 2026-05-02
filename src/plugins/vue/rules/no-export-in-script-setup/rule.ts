import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-export-in-script-setup",
  description: "disallow `export` in `<script setup>`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-export-in-script-setup.html",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
