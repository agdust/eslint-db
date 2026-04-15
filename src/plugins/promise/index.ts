import type { PluginData } from "../../types.js";
import { rule as alwaysReturn } from "./rules/always-return/rule.js";
import { rule as avoidNew } from "./rules/avoid-new/rule.js";
import { rule as catchOrReturn } from "./rules/catch-or-return/rule.js";
import { rule as noCallbackInPromise } from "./rules/no-callback-in-promise/rule.js";
import { rule as noMultipleResolved } from "./rules/no-multiple-resolved/rule.js";
import { rule as noNative } from "./rules/no-native/rule.js";
import { rule as noNesting } from "./rules/no-nesting/rule.js";
import { rule as noNewStatics } from "./rules/no-new-statics/rule.js";
import { rule as noPromiseInCallback } from "./rules/no-promise-in-callback/rule.js";
import { rule as noReturnInFinally } from "./rules/no-return-in-finally/rule.js";
import { rule as noReturnWrap } from "./rules/no-return-wrap/rule.js";
import { rule as paramNames } from "./rules/param-names/rule.js";
import { rule as preferAwaitToCallbacks } from "./rules/prefer-await-to-callbacks/rule.js";
import { rule as preferAwaitToThen } from "./rules/prefer-await-to-then/rule.js";
import { rule as preferCatch } from "./rules/prefer-catch/rule.js";
import { rule as specOnly } from "./rules/spec-only/rule.js";
import { rule as validParams } from "./rules/valid-params/rule.js";

export const promise: PluginData = {
  name: "promise",
  packageName: "eslint-plugin-promise",
  description: "Enforce best practices for JavaScript promises",
  url: "https://github.com/eslint-community/eslint-plugin-promise",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-promise",
  verifiedVersion: "7.2.1",
  rules: {
    [alwaysReturn.name]: alwaysReturn,
    [avoidNew.name]: avoidNew,
    [catchOrReturn.name]: catchOrReturn,
    [noCallbackInPromise.name]: noCallbackInPromise,
    [noMultipleResolved.name]: noMultipleResolved,
    [noNative.name]: noNative,
    [noNesting.name]: noNesting,
    [noNewStatics.name]: noNewStatics,
    [noPromiseInCallback.name]: noPromiseInCallback,
    [noReturnInFinally.name]: noReturnInFinally,
    [noReturnWrap.name]: noReturnWrap,
    [paramNames.name]: paramNames,
    [preferAwaitToCallbacks.name]: preferAwaitToCallbacks,
    [preferAwaitToThen.name]: preferAwaitToThen,
    [preferCatch.name]: preferCatch,
    [specOnly.name]: specOnly,
    [validParams.name]: validParams,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended promise rules — catches common promise mistakes",
      rules: {},
    },
  },
};
