import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-undef-components",
  description: "disallow use of undefined components in `<template>`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-undef-components.html",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 2,
    universality: 2,
  },
};
