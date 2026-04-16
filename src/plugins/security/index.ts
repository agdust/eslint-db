import type { PluginData } from "../../types.js";
import { rule as detectBidiCharacters } from "./rules/detect-bidi-characters/rule.js";
import { rule as detectBufferNoassert } from "./rules/detect-buffer-noassert/rule.js";
import { rule as detectChildProcess } from "./rules/detect-child-process/rule.js";
import { rule as detectDisableMustacheEscape } from "./rules/detect-disable-mustache-escape/rule.js";
import { rule as detectEvalWithExpression } from "./rules/detect-eval-with-expression/rule.js";
import { rule as detectNewBuffer } from "./rules/detect-new-buffer/rule.js";
import { rule as detectNoCsrfBeforeMethodOverride } from "./rules/detect-no-csrf-before-method-override/rule.js";
import { rule as detectNonLiteralFsFilename } from "./rules/detect-non-literal-fs-filename/rule.js";
import { rule as detectNonLiteralRegexp } from "./rules/detect-non-literal-regexp/rule.js";
import { rule as detectNonLiteralRequire } from "./rules/detect-non-literal-require/rule.js";
import { rule as detectObjectInjection } from "./rules/detect-object-injection/rule.js";
import { rule as detectPossibleTimingAttacks } from "./rules/detect-possible-timing-attacks/rule.js";
import { rule as detectPseudoRandomBytes } from "./rules/detect-pseudoRandomBytes/rule.js";
import { rule as detectUnsafeRegex } from "./rules/detect-unsafe-regex/rule.js";

export const security: PluginData = {
  name: "security",
  packageName: "eslint-plugin-security",
  description: "ESLint rules for Node.js security",
  url: "https://github.com/eslint-community/eslint-plugin-security",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-security",
  verifiedVersion: "4.0.0",
  rules: {
    [detectBidiCharacters.name]: detectBidiCharacters,
    [detectBufferNoassert.name]: detectBufferNoassert,
    [detectChildProcess.name]: detectChildProcess,
    [detectDisableMustacheEscape.name]: detectDisableMustacheEscape,
    [detectEvalWithExpression.name]: detectEvalWithExpression,
    [detectNewBuffer.name]: detectNewBuffer,
    [detectNoCsrfBeforeMethodOverride.name]: detectNoCsrfBeforeMethodOverride,
    [detectNonLiteralFsFilename.name]: detectNonLiteralFsFilename,
    [detectNonLiteralRegexp.name]: detectNonLiteralRegexp,
    [detectNonLiteralRequire.name]: detectNonLiteralRequire,
    [detectObjectInjection.name]: detectObjectInjection,
    [detectPossibleTimingAttacks.name]: detectPossibleTimingAttacks,
    [detectPseudoRandomBytes.name]: detectPseudoRandomBytes,
    [detectUnsafeRegex.name]: detectUnsafeRegex,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended security rules — detects common security vulnerabilities",
      rules: {},
    },
  },
};
