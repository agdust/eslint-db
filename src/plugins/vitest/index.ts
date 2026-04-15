import type { PluginData } from "../../types.js";
import { rule as consistentEachFor } from "./rules/consistent-each-for/rule.js";
import { rule as consistentTestFilename } from "./rules/consistent-test-filename/rule.js";
import { rule as consistentTestIt } from "./rules/consistent-test-it/rule.js";
import { rule as consistentVitestVi } from "./rules/consistent-vitest-vi/rule.js";
import { rule as expectExpect } from "./rules/expect-expect/rule.js";
import { rule as hoistedApisOnTop } from "./rules/hoisted-apis-on-top/rule.js";
import { rule as maxExpects } from "./rules/max-expects/rule.js";
import { rule as maxNestedDescribe } from "./rules/max-nested-describe/rule.js";
import { rule as noAliasMethods } from "./rules/no-alias-methods/rule.js";
import { rule as noCommentedOutTests } from "./rules/no-commented-out-tests/rule.js";
import { rule as noConditionalExpect } from "./rules/no-conditional-expect/rule.js";
import { rule as noConditionalInTest } from "./rules/no-conditional-in-test/rule.js";
import { rule as noConditionalTests } from "./rules/no-conditional-tests/rule.js";
import { rule as noDisabledTests } from "./rules/no-disabled-tests/rule.js";
import { rule as noDoneCallback } from "./rules/no-done-callback/rule.js";
import { rule as noDuplicateHooks } from "./rules/no-duplicate-hooks/rule.js";
import { rule as noFocusedTests } from "./rules/no-focused-tests/rule.js";
import { rule as noHooks } from "./rules/no-hooks/rule.js";
import { rule as noIdenticalTitle } from "./rules/no-identical-title/rule.js";
import { rule as noImportNodeTest } from "./rules/no-import-node-test/rule.js";
import { rule as noImportingVitestGlobals } from "./rules/no-importing-vitest-globals/rule.js";
import { rule as noInterpolationInSnapshots } from "./rules/no-interpolation-in-snapshots/rule.js";
import { rule as noLargeSnapshots } from "./rules/no-large-snapshots/rule.js";
import { rule as noMocksImport } from "./rules/no-mocks-import/rule.js";
import { rule as noRestrictedMatchers } from "./rules/no-restricted-matchers/rule.js";
import { rule as noRestrictedViMethods } from "./rules/no-restricted-vi-methods/rule.js";
import { rule as noStandaloneExpect } from "./rules/no-standalone-expect/rule.js";
import { rule as noTestPrefixes } from "./rules/no-test-prefixes/rule.js";
import { rule as noTestReturnStatement } from "./rules/no-test-return-statement/rule.js";
import { rule as noUnneededAsyncExpectFunction } from "./rules/no-unneeded-async-expect-function/rule.js";
import { rule as paddingAroundAfterAllBlocks } from "./rules/padding-around-after-all-blocks/rule.js";
import { rule as paddingAroundAfterEachBlocks } from "./rules/padding-around-after-each-blocks/rule.js";
import { rule as paddingAroundAll } from "./rules/padding-around-all/rule.js";
import { rule as paddingAroundBeforeAllBlocks } from "./rules/padding-around-before-all-blocks/rule.js";
import { rule as paddingAroundBeforeEachBlocks } from "./rules/padding-around-before-each-blocks/rule.js";
import { rule as paddingAroundDescribeBlocks } from "./rules/padding-around-describe-blocks/rule.js";
import { rule as paddingAroundExpectGroups } from "./rules/padding-around-expect-groups/rule.js";
import { rule as paddingAroundTestBlocks } from "./rules/padding-around-test-blocks/rule.js";
import { rule as preferCalledExactlyOnceWith } from "./rules/prefer-called-exactly-once-with/rule.js";
import { rule as preferCalledOnce } from "./rules/prefer-called-once/rule.js";
import { rule as preferCalledTimes } from "./rules/prefer-called-times/rule.js";
import { rule as preferCalledWith } from "./rules/prefer-called-with/rule.js";
import { rule as preferComparisonMatcher } from "./rules/prefer-comparison-matcher/rule.js";
import { rule as preferDescribeFunctionTitle } from "./rules/prefer-describe-function-title/rule.js";
import { rule as preferEach } from "./rules/prefer-each/rule.js";
import { rule as preferEqualityMatcher } from "./rules/prefer-equality-matcher/rule.js";
import { rule as preferExpectAssertions } from "./rules/prefer-expect-assertions/rule.js";
import { rule as preferExpectResolves } from "./rules/prefer-expect-resolves/rule.js";
import { rule as preferExpectTypeOf } from "./rules/prefer-expect-type-of/rule.js";
import { rule as preferHooksInOrder } from "./rules/prefer-hooks-in-order/rule.js";
import { rule as preferHooksOnTop } from "./rules/prefer-hooks-on-top/rule.js";
import { rule as preferImportInMock } from "./rules/prefer-import-in-mock/rule.js";
import { rule as preferImportingVitestGlobals } from "./rules/prefer-importing-vitest-globals/rule.js";
import { rule as preferLowercaseTitle } from "./rules/prefer-lowercase-title/rule.js";
import { rule as preferMockPromiseShorthand } from "./rules/prefer-mock-promise-shorthand/rule.js";
import { rule as preferMockReturnShorthand } from "./rules/prefer-mock-return-shorthand/rule.js";
import { rule as preferSnapshotHint } from "./rules/prefer-snapshot-hint/rule.js";
import { rule as preferSpyOn } from "./rules/prefer-spy-on/rule.js";
import { rule as preferStrictBooleanMatchers } from "./rules/prefer-strict-boolean-matchers/rule.js";
import { rule as preferStrictEqual } from "./rules/prefer-strict-equal/rule.js";
import { rule as preferToBe } from "./rules/prefer-to-be/rule.js";
import { rule as preferToBeFalsy } from "./rules/prefer-to-be-falsy/rule.js";
import { rule as preferToBeObject } from "./rules/prefer-to-be-object/rule.js";
import { rule as preferToBeTruthy } from "./rules/prefer-to-be-truthy/rule.js";
import { rule as preferToContain } from "./rules/prefer-to-contain/rule.js";
import { rule as preferToHaveBeenCalledTimes } from "./rules/prefer-to-have-been-called-times/rule.js";
import { rule as preferToHaveLength } from "./rules/prefer-to-have-length/rule.js";
import { rule as preferTodo } from "./rules/prefer-todo/rule.js";
import { rule as preferViMocked } from "./rules/prefer-vi-mocked/rule.js";
import { rule as requireAwaitedExpectPoll } from "./rules/require-awaited-expect-poll/rule.js";
import { rule as requireHook } from "./rules/require-hook/rule.js";
import { rule as requireLocalTestContextForConcurrentSnapshots } from "./rules/require-local-test-context-for-concurrent-snapshots/rule.js";
import { rule as requireMockTypeParameters } from "./rules/require-mock-type-parameters/rule.js";
import { rule as requireTestTimeout } from "./rules/require-test-timeout/rule.js";
import { rule as requireToThrowMessage } from "./rules/require-to-throw-message/rule.js";
import { rule as requireTopLevelDescribe } from "./rules/require-top-level-describe/rule.js";
import { rule as unboundMethod } from "./rules/unbound-method/rule.js";
import { rule as validDescribeCallback } from "./rules/valid-describe-callback/rule.js";
import { rule as validExpect } from "./rules/valid-expect/rule.js";
import { rule as validExpectInPromise } from "./rules/valid-expect-in-promise/rule.js";
import { rule as validTitle } from "./rules/valid-title/rule.js";
import { rule as warnTodo } from "./rules/warn-todo/rule.js";

export const vitest: PluginData = {
  name: "vitest",
  packageName: "@vitest/eslint-plugin",
  description: "ESLint rules for Vitest testing framework",
  url: "https://github.com/vitest-dev/eslint-plugin-vitest",
  npmUrl: "https://www.npmjs.com/package/@vitest/eslint-plugin",
  verifiedVersion: "1.6.15",
  rules: {
    [consistentEachFor.name]: consistentEachFor,
    [consistentTestFilename.name]: consistentTestFilename,
    [consistentTestIt.name]: consistentTestIt,
    [consistentVitestVi.name]: consistentVitestVi,
    [expectExpect.name]: expectExpect,
    [hoistedApisOnTop.name]: hoistedApisOnTop,
    [maxExpects.name]: maxExpects,
    [maxNestedDescribe.name]: maxNestedDescribe,
    [noAliasMethods.name]: noAliasMethods,
    [noCommentedOutTests.name]: noCommentedOutTests,
    [noConditionalExpect.name]: noConditionalExpect,
    [noConditionalInTest.name]: noConditionalInTest,
    [noConditionalTests.name]: noConditionalTests,
    [noDisabledTests.name]: noDisabledTests,
    [noDoneCallback.name]: noDoneCallback,
    [noDuplicateHooks.name]: noDuplicateHooks,
    [noFocusedTests.name]: noFocusedTests,
    [noHooks.name]: noHooks,
    [noIdenticalTitle.name]: noIdenticalTitle,
    [noImportNodeTest.name]: noImportNodeTest,
    [noImportingVitestGlobals.name]: noImportingVitestGlobals,
    [noInterpolationInSnapshots.name]: noInterpolationInSnapshots,
    [noLargeSnapshots.name]: noLargeSnapshots,
    [noMocksImport.name]: noMocksImport,
    [noRestrictedMatchers.name]: noRestrictedMatchers,
    [noRestrictedViMethods.name]: noRestrictedViMethods,
    [noStandaloneExpect.name]: noStandaloneExpect,
    [noTestPrefixes.name]: noTestPrefixes,
    [noTestReturnStatement.name]: noTestReturnStatement,
    [noUnneededAsyncExpectFunction.name]: noUnneededAsyncExpectFunction,
    [paddingAroundAfterAllBlocks.name]: paddingAroundAfterAllBlocks,
    [paddingAroundAfterEachBlocks.name]: paddingAroundAfterEachBlocks,
    [paddingAroundAll.name]: paddingAroundAll,
    [paddingAroundBeforeAllBlocks.name]: paddingAroundBeforeAllBlocks,
    [paddingAroundBeforeEachBlocks.name]: paddingAroundBeforeEachBlocks,
    [paddingAroundDescribeBlocks.name]: paddingAroundDescribeBlocks,
    [paddingAroundExpectGroups.name]: paddingAroundExpectGroups,
    [paddingAroundTestBlocks.name]: paddingAroundTestBlocks,
    [preferCalledExactlyOnceWith.name]: preferCalledExactlyOnceWith,
    [preferCalledOnce.name]: preferCalledOnce,
    [preferCalledTimes.name]: preferCalledTimes,
    [preferCalledWith.name]: preferCalledWith,
    [preferComparisonMatcher.name]: preferComparisonMatcher,
    [preferDescribeFunctionTitle.name]: preferDescribeFunctionTitle,
    [preferEach.name]: preferEach,
    [preferEqualityMatcher.name]: preferEqualityMatcher,
    [preferExpectAssertions.name]: preferExpectAssertions,
    [preferExpectResolves.name]: preferExpectResolves,
    [preferExpectTypeOf.name]: preferExpectTypeOf,
    [preferHooksInOrder.name]: preferHooksInOrder,
    [preferHooksOnTop.name]: preferHooksOnTop,
    [preferImportInMock.name]: preferImportInMock,
    [preferImportingVitestGlobals.name]: preferImportingVitestGlobals,
    [preferLowercaseTitle.name]: preferLowercaseTitle,
    [preferMockPromiseShorthand.name]: preferMockPromiseShorthand,
    [preferMockReturnShorthand.name]: preferMockReturnShorthand,
    [preferSnapshotHint.name]: preferSnapshotHint,
    [preferSpyOn.name]: preferSpyOn,
    [preferStrictBooleanMatchers.name]: preferStrictBooleanMatchers,
    [preferStrictEqual.name]: preferStrictEqual,
    [preferToBe.name]: preferToBe,
    [preferToBeFalsy.name]: preferToBeFalsy,
    [preferToBeObject.name]: preferToBeObject,
    [preferToBeTruthy.name]: preferToBeTruthy,
    [preferToContain.name]: preferToContain,
    [preferToHaveBeenCalledTimes.name]: preferToHaveBeenCalledTimes,
    [preferToHaveLength.name]: preferToHaveLength,
    [preferTodo.name]: preferTodo,
    [preferViMocked.name]: preferViMocked,
    [requireAwaitedExpectPoll.name]: requireAwaitedExpectPoll,
    [requireHook.name]: requireHook,
    [requireLocalTestContextForConcurrentSnapshots.name]: requireLocalTestContextForConcurrentSnapshots,
    [requireMockTypeParameters.name]: requireMockTypeParameters,
    [requireTestTimeout.name]: requireTestTimeout,
    [requireToThrowMessage.name]: requireToThrowMessage,
    [requireTopLevelDescribe.name]: requireTopLevelDescribe,
    [unboundMethod.name]: unboundMethod,
    [validDescribeCallback.name]: validDescribeCallback,
    [validExpect.name]: validExpect,
    [validExpectInPromise.name]: validExpectInPromise,
    [validTitle.name]: validTitle,
    [warnTodo.name]: warnTodo,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended Vitest rules — catches common testing mistakes",
      rules: {},
    },
  },
};
