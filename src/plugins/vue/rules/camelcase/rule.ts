import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "camelcase",
  description: "Enforce camelcase naming convention in `<template>`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/camelcase.html",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 3,
    universality: 2,
  },
};
