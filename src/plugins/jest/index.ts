import type { PluginData } from "../../types.js";
import { rule as consistentTestIt } from "./rules/consistent-test-it/rule.js";
import { rule as expectExpect } from "./rules/expect-expect/rule.js";
import { rule as maxExpects } from "./rules/max-expects/rule.js";
import { rule as maxNestedDescribe } from "./rules/max-nested-describe/rule.js";
import { rule as noAliasMethods } from "./rules/no-alias-methods/rule.js";
import { rule as noCommentedOutTests } from "./rules/no-commented-out-tests/rule.js";
import { rule as noConditionalExpect } from "./rules/no-conditional-expect/rule.js";
import { rule as noConditionalInTest } from "./rules/no-conditional-in-test/rule.js";
import { rule as noConfusingSetTimeout } from "./rules/no-confusing-set-timeout/rule.js";
import { rule as noDeprecatedFunctions } from "./rules/no-deprecated-functions/rule.js";
import { rule as noDisabledTests } from "./rules/no-disabled-tests/rule.js";
import { rule as noDoneCallback } from "./rules/no-done-callback/rule.js";
import { rule as noDuplicateHooks } from "./rules/no-duplicate-hooks/rule.js";
import { rule as noErrorEqual } from "./rules/no-error-equal/rule.js";
import { rule as noExport } from "./rules/no-export/rule.js";
import { rule as noFocusedTests } from "./rules/no-focused-tests/rule.js";
import { rule as noHooks } from "./rules/no-hooks/rule.js";
import { rule as noIdenticalTitle } from "./rules/no-identical-title/rule.js";
import { rule as noInterpolationInSnapshots } from "./rules/no-interpolation-in-snapshots/rule.js";
import { rule as noJasmineGlobals } from "./rules/no-jasmine-globals/rule.js";
import { rule as noLargeSnapshots } from "./rules/no-large-snapshots/rule.js";
import { rule as noMocksImport } from "./rules/no-mocks-import/rule.js";
import { rule as noRestrictedJestMethods } from "./rules/no-restricted-jest-methods/rule.js";
import { rule as noRestrictedMatchers } from "./rules/no-restricted-matchers/rule.js";
import { rule as noStandaloneExpect } from "./rules/no-standalone-expect/rule.js";
import { rule as noTestPrefixes } from "./rules/no-test-prefixes/rule.js";
import { rule as noTestReturnStatement } from "./rules/no-test-return-statement/rule.js";
import { rule as noUnnecessaryAssertion } from "./rules/no-unnecessary-assertion/rule.js";
import { rule as noUnneededAsyncExpectFunction } from "./rules/no-unneeded-async-expect-function/rule.js";
import { rule as noUntypedMockFactory } from "./rules/no-untyped-mock-factory/rule.js";
import { rule as paddingAroundAfterAllBlocks } from "./rules/padding-around-after-all-blocks/rule.js";
import { rule as paddingAroundAfterEachBlocks } from "./rules/padding-around-after-each-blocks/rule.js";
import { rule as paddingAroundAll } from "./rules/padding-around-all/rule.js";
import { rule as paddingAroundBeforeAllBlocks } from "./rules/padding-around-before-all-blocks/rule.js";
import { rule as paddingAroundBeforeEachBlocks } from "./rules/padding-around-before-each-blocks/rule.js";
import { rule as paddingAroundDescribeBlocks } from "./rules/padding-around-describe-blocks/rule.js";
import { rule as paddingAroundExpectGroups } from "./rules/padding-around-expect-groups/rule.js";
import { rule as paddingAroundTestBlocks } from "./rules/padding-around-test-blocks/rule.js";
import { rule as preferCalledWith } from "./rules/prefer-called-with/rule.js";
import { rule as preferComparisonMatcher } from "./rules/prefer-comparison-matcher/rule.js";
import { rule as preferEach } from "./rules/prefer-each/rule.js";
import { rule as preferEndingWithAnExpect } from "./rules/prefer-ending-with-an-expect/rule.js";
import { rule as preferEqualityMatcher } from "./rules/prefer-equality-matcher/rule.js";
import { rule as preferExpectAssertions } from "./rules/prefer-expect-assertions/rule.js";
import { rule as preferExpectResolves } from "./rules/prefer-expect-resolves/rule.js";
import { rule as preferHooksInOrder } from "./rules/prefer-hooks-in-order/rule.js";
import { rule as preferHooksOnTop } from "./rules/prefer-hooks-on-top/rule.js";
import { rule as preferImportingJestGlobals } from "./rules/prefer-importing-jest-globals/rule.js";
import { rule as preferJestMocked } from "./rules/prefer-jest-mocked/rule.js";
import { rule as preferLowercaseTitle } from "./rules/prefer-lowercase-title/rule.js";
import { rule as preferMockPromiseShorthand } from "./rules/prefer-mock-promise-shorthand/rule.js";
import { rule as preferMockReturnShorthand } from "./rules/prefer-mock-return-shorthand/rule.js";
import { rule as preferSnapshotHint } from "./rules/prefer-snapshot-hint/rule.js";
import { rule as preferSpyOn } from "./rules/prefer-spy-on/rule.js";
import { rule as preferStrictEqual } from "./rules/prefer-strict-equal/rule.js";
import { rule as preferToBe } from "./rules/prefer-to-be/rule.js";
import { rule as preferToContain } from "./rules/prefer-to-contain/rule.js";
import { rule as preferToHaveBeenCalled } from "./rules/prefer-to-have-been-called/rule.js";
import { rule as preferToHaveBeenCalledTimes } from "./rules/prefer-to-have-been-called-times/rule.js";
import { rule as preferToHaveLength } from "./rules/prefer-to-have-length/rule.js";
import { rule as preferTodo } from "./rules/prefer-todo/rule.js";
import { rule as requireHook } from "./rules/require-hook/rule.js";
import { rule as requireToThrowMessage } from "./rules/require-to-throw-message/rule.js";
import { rule as requireTopLevelDescribe } from "./rules/require-top-level-describe/rule.js";
import { rule as unboundMethod } from "./rules/unbound-method/rule.js";
import { rule as validDescribeCallback } from "./rules/valid-describe-callback/rule.js";
import { rule as validExpect } from "./rules/valid-expect/rule.js";
import { rule as validExpectInPromise } from "./rules/valid-expect-in-promise/rule.js";
import { rule as validExpectWithPromise } from "./rules/valid-expect-with-promise/rule.js";
import { rule as validMockModulePath } from "./rules/valid-mock-module-path/rule.js";
import { rule as validTitle } from "./rules/valid-title/rule.js";

export const jest: PluginData = {
  name: "jest",
  packageName: "eslint-plugin-jest",
  description: "ESLint rules for Jest testing framework",
  url: "https://github.com/jest-community/eslint-plugin-jest",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-jest",
  verifiedVersion: "29.15.2",
  rules: {
    [consistentTestIt.name]: consistentTestIt,
    [expectExpect.name]: expectExpect,
    [maxExpects.name]: maxExpects,
    [maxNestedDescribe.name]: maxNestedDescribe,
    [noAliasMethods.name]: noAliasMethods,
    [noCommentedOutTests.name]: noCommentedOutTests,
    [noConditionalExpect.name]: noConditionalExpect,
    [noConditionalInTest.name]: noConditionalInTest,
    [noConfusingSetTimeout.name]: noConfusingSetTimeout,
    [noDeprecatedFunctions.name]: noDeprecatedFunctions,
    [noDisabledTests.name]: noDisabledTests,
    [noDoneCallback.name]: noDoneCallback,
    [noDuplicateHooks.name]: noDuplicateHooks,
    [noErrorEqual.name]: noErrorEqual,
    [noExport.name]: noExport,
    [noFocusedTests.name]: noFocusedTests,
    [noHooks.name]: noHooks,
    [noIdenticalTitle.name]: noIdenticalTitle,
    [noInterpolationInSnapshots.name]: noInterpolationInSnapshots,
    [noJasmineGlobals.name]: noJasmineGlobals,
    [noLargeSnapshots.name]: noLargeSnapshots,
    [noMocksImport.name]: noMocksImport,
    [noRestrictedJestMethods.name]: noRestrictedJestMethods,
    [noRestrictedMatchers.name]: noRestrictedMatchers,
    [noStandaloneExpect.name]: noStandaloneExpect,
    [noTestPrefixes.name]: noTestPrefixes,
    [noTestReturnStatement.name]: noTestReturnStatement,
    [noUnnecessaryAssertion.name]: noUnnecessaryAssertion,
    [noUnneededAsyncExpectFunction.name]: noUnneededAsyncExpectFunction,
    [noUntypedMockFactory.name]: noUntypedMockFactory,
    [paddingAroundAfterAllBlocks.name]: paddingAroundAfterAllBlocks,
    [paddingAroundAfterEachBlocks.name]: paddingAroundAfterEachBlocks,
    [paddingAroundAll.name]: paddingAroundAll,
    [paddingAroundBeforeAllBlocks.name]: paddingAroundBeforeAllBlocks,
    [paddingAroundBeforeEachBlocks.name]: paddingAroundBeforeEachBlocks,
    [paddingAroundDescribeBlocks.name]: paddingAroundDescribeBlocks,
    [paddingAroundExpectGroups.name]: paddingAroundExpectGroups,
    [paddingAroundTestBlocks.name]: paddingAroundTestBlocks,
    [preferCalledWith.name]: preferCalledWith,
    [preferComparisonMatcher.name]: preferComparisonMatcher,
    [preferEach.name]: preferEach,
    [preferEndingWithAnExpect.name]: preferEndingWithAnExpect,
    [preferEqualityMatcher.name]: preferEqualityMatcher,
    [preferExpectAssertions.name]: preferExpectAssertions,
    [preferExpectResolves.name]: preferExpectResolves,
    [preferHooksInOrder.name]: preferHooksInOrder,
    [preferHooksOnTop.name]: preferHooksOnTop,
    [preferImportingJestGlobals.name]: preferImportingJestGlobals,
    [preferJestMocked.name]: preferJestMocked,
    [preferLowercaseTitle.name]: preferLowercaseTitle,
    [preferMockPromiseShorthand.name]: preferMockPromiseShorthand,
    [preferMockReturnShorthand.name]: preferMockReturnShorthand,
    [preferSnapshotHint.name]: preferSnapshotHint,
    [preferSpyOn.name]: preferSpyOn,
    [preferStrictEqual.name]: preferStrictEqual,
    [preferToBe.name]: preferToBe,
    [preferToContain.name]: preferToContain,
    [preferToHaveBeenCalled.name]: preferToHaveBeenCalled,
    [preferToHaveBeenCalledTimes.name]: preferToHaveBeenCalledTimes,
    [preferToHaveLength.name]: preferToHaveLength,
    [preferTodo.name]: preferTodo,
    [requireHook.name]: requireHook,
    [requireToThrowMessage.name]: requireToThrowMessage,
    [requireTopLevelDescribe.name]: requireTopLevelDescribe,
    [unboundMethod.name]: unboundMethod,
    [validDescribeCallback.name]: validDescribeCallback,
    [validExpect.name]: validExpect,
    [validExpectInPromise.name]: validExpectInPromise,
    [validExpectWithPromise.name]: validExpectWithPromise,
    [validMockModulePath.name]: validMockModulePath,
    [validTitle.name]: validTitle,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended Jest rules — catches common testing mistakes",
      rules: {},
    },
    style: {
      name: "style",
      description: "Jest style rules — enforces consistent test code style",
      rules: {},
    },
  },
};
