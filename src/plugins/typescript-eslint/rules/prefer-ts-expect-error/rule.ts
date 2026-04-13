import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-ts-expect-error",
  description: "Enforce using `@ts-expect-error` over `@ts-ignore`",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: ["@typescript-eslint/ban-ts-comment"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/prefer-ts-expect-error",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
