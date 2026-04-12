import type { PluginData } from "../../types.js";
import { rule as noArrayForEach } from "./rules/no-array-for-each/rule.js";
import { rule as noNull } from "./rules/no-null/rule.js";
import { rule as preferNodeProtocol } from "./rules/prefer-node-protocol/rule.js";
import { rule as betterRegex } from "./rules/better-regex/rule.js";
import { rule as noUselessUndefined } from "./rules/no-useless-undefined/rule.js";
import { rule as preferTernary } from "./rules/prefer-ternary/rule.js";
import { rule as preventAbbreviations } from "./rules/prevent-abbreviations/rule.js";
import { rule as filenameCase } from "./rules/filename-case/rule.js";
import { rule as noNestedTernary } from "./rules/no-nested-ternary/rule.js";
import { rule as errorMessage } from "./rules/error-message/rule.js";
import { rule as preferArrayFlatMap } from "./rules/prefer-array-flat-map/rule.js";
import { rule as preferNumberProperties } from "./rules/prefer-number-properties/rule.js";
import { rule as noInstanceofArray } from "./rules/no-instanceof-array/rule.js";

export const unicorn: PluginData = {
  name: "unicorn",
  packageName: "eslint-plugin-unicorn",
  description:
    "More than 100 powerful ESLint rules for cleaner, more readable JavaScript",
  url: "https://github.com/sindresorhus/eslint-plugin-unicorn",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-unicorn",
  verifiedVersion: "58.0.0",
  rules: {
    [noArrayForEach.name]: noArrayForEach,
    [noNull.name]: noNull,
    [preferNodeProtocol.name]: preferNodeProtocol,
    [betterRegex.name]: betterRegex,
    [noUselessUndefined.name]: noUselessUndefined,
    [preferTernary.name]: preferTernary,
    [preventAbbreviations.name]: preventAbbreviations,
    [filenameCase.name]: filenameCase,
    [noNestedTernary.name]: noNestedTernary,
    [errorMessage.name]: errorMessage,
    [preferArrayFlatMap.name]: preferArrayFlatMap,
    [preferNumberProperties.name]: preferNumberProperties,
    [noInstanceofArray.name]: noInstanceofArray,
  },
  configs: {
    recommended: {
      name: "recommended",
      description: "Recommended unicorn rules — enables all stable rules",
      rules: {
        "no-array-for-each": "error",
        "no-null": "error",
        "prefer-node-protocol": "error",
        "better-regex": "error",
        "no-useless-undefined": "error",
        "prefer-ternary": "error",
        "prevent-abbreviations": "error",
        "filename-case": "error",
        "no-nested-ternary": "error",
        "error-message": "error",
        "prefer-array-flat-map": "error",
        "prefer-number-properties": "error",
        "no-instanceof-array": "error",
      },
    },
  },
};
