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
import { rule as catchErrorName } from "./rules/catch-error-name/rule.js";
import { rule as consistentAssert } from "./rules/consistent-assert/rule.js";
import { rule as consistentDateClone } from "./rules/consistent-date-clone/rule.js";
import { rule as consistentDestructuring } from "./rules/consistent-destructuring/rule.js";
import { rule as consistentEmptyArraySpread } from "./rules/consistent-empty-array-spread/rule.js";
import { rule as consistentExistenceIndexCheck } from "./rules/consistent-existence-index-check/rule.js";
import { rule as consistentFunctionScoping } from "./rules/consistent-function-scoping/rule.js";
import { rule as customErrorDefinition } from "./rules/custom-error-definition/rule.js";
import { rule as emptyBraceSpaces } from "./rules/empty-brace-spaces/rule.js";
import { rule as escapeCase } from "./rules/escape-case/rule.js";
import { rule as expiringTodoComments } from "./rules/expiring-todo-comments/rule.js";
import { rule as explicitLengthCheck } from "./rules/explicit-length-check/rule.js";
import { rule as importStyle } from "./rules/import-style/rule.js";
import { rule as newForBuiltins } from "./rules/new-for-builtins/rule.js";
import { rule as noAbusiveEslintDisable } from "./rules/no-abusive-eslint-disable/rule.js";
import { rule as noAccessorRecursion } from "./rules/no-accessor-recursion/rule.js";
import { rule as noAnonymousDefaultExport } from "./rules/no-anonymous-default-export/rule.js";
import { rule as noArrayCallbackReference } from "./rules/no-array-callback-reference/rule.js";
import { rule as noArrayMethodThisArgument } from "./rules/no-array-method-this-argument/rule.js";
import { rule as noArrayPushPush } from "./rules/no-array-push-push/rule.js";
import { rule as noArrayReduce } from "./rules/no-array-reduce/rule.js";
import { rule as noAwaitExpressionMember } from "./rules/no-await-expression-member/rule.js";
import { rule as noAwaitInPromiseMethods } from "./rules/no-await-in-promise-methods/rule.js";
import { rule as noConsoleSpaces } from "./rules/no-console-spaces/rule.js";
import { rule as noDocumentCookie } from "./rules/no-document-cookie/rule.js";
import { rule as noEmptyFile } from "./rules/no-empty-file/rule.js";
import { rule as noForLoop } from "./rules/no-for-loop/rule.js";
import { rule as noHexEscape } from "./rules/no-hex-escape/rule.js";
import { rule as noInstanceofBuiltins } from "./rules/no-instanceof-builtins/rule.js";
import { rule as noInvalidFetchOptions } from "./rules/no-invalid-fetch-options/rule.js";
import { rule as noInvalidRemoveEventListener } from "./rules/no-invalid-remove-event-listener/rule.js";
import { rule as noKeywordPrefix } from "./rules/no-keyword-prefix/rule.js";
import { rule as noLengthAsSliceEnd } from "./rules/no-length-as-slice-end/rule.js";
import { rule as noLonelyIf } from "./rules/no-lonely-if/rule.js";
import { rule as noMagicArrayFlatDepth } from "./rules/no-magic-array-flat-depth/rule.js";
import { rule as noNamedDefault } from "./rules/no-named-default/rule.js";
import { rule as noNegatedCondition } from "./rules/no-negated-condition/rule.js";
import { rule as noNegationInEqualityCheck } from "./rules/no-negation-in-equality-check/rule.js";
import { rule as noNewArray } from "./rules/no-new-array/rule.js";
import { rule as noNewBuffer } from "./rules/no-new-buffer/rule.js";
import { rule as noObjectAsDefaultParameter } from "./rules/no-object-as-default-parameter/rule.js";
import { rule as noProcessExit } from "./rules/no-process-exit/rule.js";
import { rule as noSinglePromiseInPromiseMethods } from "./rules/no-single-promise-in-promise-methods/rule.js";
import { rule as noStaticOnlyClass } from "./rules/no-static-only-class/rule.js";
import { rule as noThenable } from "./rules/no-thenable/rule.js";
import { rule as noThisAssignment } from "./rules/no-this-assignment/rule.js";
import { rule as noTypeofUndefined } from "./rules/no-typeof-undefined/rule.js";
import { rule as noUnnecessaryAwait } from "./rules/no-unnecessary-await/rule.js";
import { rule as noUnnecessaryPolyfills } from "./rules/no-unnecessary-polyfills/rule.js";
import { rule as noUnreadableArrayDestructuring } from "./rules/no-unreadable-array-destructuring/rule.js";
import { rule as noUnreadableIife } from "./rules/no-unreadable-iife/rule.js";
import { rule as noUnusedProperties } from "./rules/no-unused-properties/rule.js";
import { rule as noUselessFallbackInSpread } from "./rules/no-useless-fallback-in-spread/rule.js";
import { rule as noUselessLengthCheck } from "./rules/no-useless-length-check/rule.js";
import { rule as noUselessPromiseResolveReject } from "./rules/no-useless-promise-resolve-reject/rule.js";
import { rule as noUselessSpread } from "./rules/no-useless-spread/rule.js";
import { rule as noUselessSwitchCase } from "./rules/no-useless-switch-case/rule.js";
import { rule as noZeroFractions } from "./rules/no-zero-fractions/rule.js";
import { rule as numberLiteralCase } from "./rules/number-literal-case/rule.js";
import { rule as numericSeparatorsStyle } from "./rules/numeric-separators-style/rule.js";
import { rule as preferAddEventListener } from "./rules/prefer-add-event-listener/rule.js";
import { rule as preferArrayFind } from "./rules/prefer-array-find/rule.js";
import { rule as preferArrayFlat } from "./rules/prefer-array-flat/rule.js";
import { rule as preferArrayIndexOf } from "./rules/prefer-array-index-of/rule.js";
import { rule as preferArraySome } from "./rules/prefer-array-some/rule.js";
import { rule as preferAt } from "./rules/prefer-at/rule.js";
import { rule as preferBlobReadingMethods } from "./rules/prefer-blob-reading-methods/rule.js";
import { rule as preferCodePoint } from "./rules/prefer-code-point/rule.js";
import { rule as preferDateNow } from "./rules/prefer-date-now/rule.js";
import { rule as preferDefaultParameters } from "./rules/prefer-default-parameters/rule.js";
import { rule as preferDomNodeAppend } from "./rules/prefer-dom-node-append/rule.js";
import { rule as preferDomNodeDataset } from "./rules/prefer-dom-node-dataset/rule.js";
import { rule as preferDomNodeRemove } from "./rules/prefer-dom-node-remove/rule.js";
import { rule as preferDomNodeTextContent } from "./rules/prefer-dom-node-text-content/rule.js";
import { rule as preferEventTarget } from "./rules/prefer-event-target/rule.js";
import { rule as preferExportFrom } from "./rules/prefer-export-from/rule.js";
import { rule as preferGlobalThis } from "./rules/prefer-global-this/rule.js";
import { rule as preferIncludes } from "./rules/prefer-includes/rule.js";
import { rule as preferJsonParseBuffer } from "./rules/prefer-json-parse-buffer/rule.js";
import { rule as preferKeyboardEventKey } from "./rules/prefer-keyboard-event-key/rule.js";
import { rule as preferLogicalOperatorOverTernary } from "./rules/prefer-logical-operator-over-ternary/rule.js";
import { rule as preferMathMinMax } from "./rules/prefer-math-min-max/rule.js";
import { rule as preferMathTrunc } from "./rules/prefer-math-trunc/rule.js";
import { rule as preferModernDomApis } from "./rules/prefer-modern-dom-apis/rule.js";
import { rule as preferModernMathApis } from "./rules/prefer-modern-math-apis/rule.js";
import { rule as preferModule } from "./rules/prefer-module/rule.js";
import { rule as preferNativeCoercionFunctions } from "./rules/prefer-native-coercion-functions/rule.js";
import { rule as preferNegativeIndex } from "./rules/prefer-negative-index/rule.js";
import { rule as preferObjectFromEntries } from "./rules/prefer-object-from-entries/rule.js";
import { rule as preferOptionalCatchBinding } from "./rules/prefer-optional-catch-binding/rule.js";
import { rule as preferPrototypeMethods } from "./rules/prefer-prototype-methods/rule.js";
import { rule as preferQuerySelector } from "./rules/prefer-query-selector/rule.js";
import { rule as preferReflectApply } from "./rules/prefer-reflect-apply/rule.js";
import { rule as preferRegexpTest } from "./rules/prefer-regexp-test/rule.js";
import { rule as preferSetHas } from "./rules/prefer-set-has/rule.js";
import { rule as preferSetSize } from "./rules/prefer-set-size/rule.js";
import { rule as preferSpread } from "./rules/prefer-spread/rule.js";
import { rule as preferStringRaw } from "./rules/prefer-string-raw/rule.js";
import { rule as preferStringReplaceAll } from "./rules/prefer-string-replace-all/rule.js";
import { rule as preferStringSlice } from "./rules/prefer-string-slice/rule.js";
import { rule as preferStringStartsEndsWith } from "./rules/prefer-string-starts-ends-with/rule.js";
import { rule as preferStringTrimStartEnd } from "./rules/prefer-string-trim-start-end/rule.js";
import { rule as preferStructuredClone } from "./rules/prefer-structured-clone/rule.js";
import { rule as preferSwitch } from "./rules/prefer-switch/rule.js";
import { rule as preferTopLevelAwait } from "./rules/prefer-top-level-await/rule.js";
import { rule as preferTypeError } from "./rules/prefer-type-error/rule.js";
import { rule as relativeUrlStyle } from "./rules/relative-url-style/rule.js";
import { rule as requireArrayJoinSeparator } from "./rules/require-array-join-separator/rule.js";
import { rule as requireNumberToFixedDigitsArgument } from "./rules/require-number-to-fixed-digits-argument/rule.js";
import { rule as requirePostMessageTargetOrigin } from "./rules/require-post-message-target-origin/rule.js";
import { rule as stringContent } from "./rules/string-content/rule.js";
import { rule as switchCaseBraces } from "./rules/switch-case-braces/rule.js";
import { rule as templateIndent } from "./rules/template-indent/rule.js";
import { rule as textEncodingIdentifierCase } from "./rules/text-encoding-identifier-case/rule.js";
import { rule as throwNewError } from "./rules/throw-new-error/rule.js";
import { rule as consistentTemplateLiteralEscape } from "./rules/consistent-template-literal-escape/rule.js";
import { rule as isolatedFunctions } from "./rules/isolated-functions/rule.js";
import { rule as noArrayReverse } from "./rules/no-array-reverse/rule.js";
import { rule as noArraySort } from "./rules/no-array-sort/rule.js";
import { rule as noImmediateMutation } from "./rules/no-immediate-mutation/rule.js";
import { rule as noUnnecessaryArrayFlatDepth } from "./rules/no-unnecessary-array-flat-depth/rule.js";
import { rule as noUnnecessaryArraySpliceCount } from "./rules/no-unnecessary-array-splice-count/rule.js";
import { rule as noUnnecessarySliceEnd } from "./rules/no-unnecessary-slice-end/rule.js";
import { rule as noUselessCollectionArgument } from "./rules/no-useless-collection-argument/rule.js";
import { rule as noUselessErrorCaptureStackTrace } from "./rules/no-useless-error-capture-stack-trace/rule.js";
import { rule as noUselessIteratorToArray } from "./rules/no-useless-iterator-to-array/rule.js";
import { rule as preferBigintLiterals } from "./rules/prefer-bigint-literals/rule.js";
import { rule as preferClassFields } from "./rules/prefer-class-fields/rule.js";
import { rule as preferClasslistToggle } from "./rules/prefer-classlist-toggle/rule.js";
import { rule as preferImportMetaProperties } from "./rules/prefer-import-meta-properties/rule.js";
import { rule as preferResponseStaticJson } from "./rules/prefer-response-static-json/rule.js";
import { rule as preferSimpleConditionFirst } from "./rules/prefer-simple-condition-first/rule.js";
import { rule as preferSingleCall } from "./rules/prefer-single-call/rule.js";
import { rule as requireModuleAttributes } from "./rules/require-module-attributes/rule.js";
import { rule as requireModuleSpecifiers } from "./rules/require-module-specifiers/rule.js";
import { rule as switchCaseBreakPosition } from "./rules/switch-case-break-position/rule.js";

export const unicorn: PluginData = {
  name: "unicorn",
  packageName: "eslint-plugin-unicorn",
  description:
    "More than 100 powerful ESLint rules for cleaner, more readable JavaScript",
  url: "https://github.com/sindresorhus/eslint-plugin-unicorn",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-unicorn",
  verifiedVersion: "64.0.0",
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
    [catchErrorName.name]: catchErrorName,
    [consistentAssert.name]: consistentAssert,
    [consistentDateClone.name]: consistentDateClone,
    [consistentDestructuring.name]: consistentDestructuring,
    [consistentEmptyArraySpread.name]: consistentEmptyArraySpread,
    [consistentExistenceIndexCheck.name]: consistentExistenceIndexCheck,
    [consistentFunctionScoping.name]: consistentFunctionScoping,
    [customErrorDefinition.name]: customErrorDefinition,
    [emptyBraceSpaces.name]: emptyBraceSpaces,
    [escapeCase.name]: escapeCase,
    [expiringTodoComments.name]: expiringTodoComments,
    [explicitLengthCheck.name]: explicitLengthCheck,
    [importStyle.name]: importStyle,
    [newForBuiltins.name]: newForBuiltins,
    [noAbusiveEslintDisable.name]: noAbusiveEslintDisable,
    [noAccessorRecursion.name]: noAccessorRecursion,
    [noAnonymousDefaultExport.name]: noAnonymousDefaultExport,
    [noArrayCallbackReference.name]: noArrayCallbackReference,
    [noArrayMethodThisArgument.name]: noArrayMethodThisArgument,
    [noArrayPushPush.name]: noArrayPushPush,
    [noArrayReduce.name]: noArrayReduce,
    [noAwaitExpressionMember.name]: noAwaitExpressionMember,
    [noAwaitInPromiseMethods.name]: noAwaitInPromiseMethods,
    [noConsoleSpaces.name]: noConsoleSpaces,
    [noDocumentCookie.name]: noDocumentCookie,
    [noEmptyFile.name]: noEmptyFile,
    [noForLoop.name]: noForLoop,
    [noHexEscape.name]: noHexEscape,
    [noInstanceofBuiltins.name]: noInstanceofBuiltins,
    [noInvalidFetchOptions.name]: noInvalidFetchOptions,
    [noInvalidRemoveEventListener.name]: noInvalidRemoveEventListener,
    [noKeywordPrefix.name]: noKeywordPrefix,
    [noLengthAsSliceEnd.name]: noLengthAsSliceEnd,
    [noLonelyIf.name]: noLonelyIf,
    [noMagicArrayFlatDepth.name]: noMagicArrayFlatDepth,
    [noNamedDefault.name]: noNamedDefault,
    [noNegatedCondition.name]: noNegatedCondition,
    [noNegationInEqualityCheck.name]: noNegationInEqualityCheck,
    [noNewArray.name]: noNewArray,
    [noNewBuffer.name]: noNewBuffer,
    [noObjectAsDefaultParameter.name]: noObjectAsDefaultParameter,
    [noProcessExit.name]: noProcessExit,
    [noSinglePromiseInPromiseMethods.name]: noSinglePromiseInPromiseMethods,
    [noStaticOnlyClass.name]: noStaticOnlyClass,
    [noThenable.name]: noThenable,
    [noThisAssignment.name]: noThisAssignment,
    [noTypeofUndefined.name]: noTypeofUndefined,
    [noUnnecessaryAwait.name]: noUnnecessaryAwait,
    [noUnnecessaryPolyfills.name]: noUnnecessaryPolyfills,
    [noUnreadableArrayDestructuring.name]: noUnreadableArrayDestructuring,
    [noUnreadableIife.name]: noUnreadableIife,
    [noUnusedProperties.name]: noUnusedProperties,
    [noUselessFallbackInSpread.name]: noUselessFallbackInSpread,
    [noUselessLengthCheck.name]: noUselessLengthCheck,
    [noUselessPromiseResolveReject.name]: noUselessPromiseResolveReject,
    [noUselessSpread.name]: noUselessSpread,
    [noUselessSwitchCase.name]: noUselessSwitchCase,
    [noZeroFractions.name]: noZeroFractions,
    [numberLiteralCase.name]: numberLiteralCase,
    [numericSeparatorsStyle.name]: numericSeparatorsStyle,
    [preferAddEventListener.name]: preferAddEventListener,
    [preferArrayFind.name]: preferArrayFind,
    [preferArrayFlat.name]: preferArrayFlat,
    [preferArrayIndexOf.name]: preferArrayIndexOf,
    [preferArraySome.name]: preferArraySome,
    [preferAt.name]: preferAt,
    [preferBlobReadingMethods.name]: preferBlobReadingMethods,
    [preferCodePoint.name]: preferCodePoint,
    [preferDateNow.name]: preferDateNow,
    [preferDefaultParameters.name]: preferDefaultParameters,
    [preferDomNodeAppend.name]: preferDomNodeAppend,
    [preferDomNodeDataset.name]: preferDomNodeDataset,
    [preferDomNodeRemove.name]: preferDomNodeRemove,
    [preferDomNodeTextContent.name]: preferDomNodeTextContent,
    [preferEventTarget.name]: preferEventTarget,
    [preferExportFrom.name]: preferExportFrom,
    [preferGlobalThis.name]: preferGlobalThis,
    [preferIncludes.name]: preferIncludes,
    [preferJsonParseBuffer.name]: preferJsonParseBuffer,
    [preferKeyboardEventKey.name]: preferKeyboardEventKey,
    [preferLogicalOperatorOverTernary.name]: preferLogicalOperatorOverTernary,
    [preferMathMinMax.name]: preferMathMinMax,
    [preferMathTrunc.name]: preferMathTrunc,
    [preferModernDomApis.name]: preferModernDomApis,
    [preferModernMathApis.name]: preferModernMathApis,
    [preferModule.name]: preferModule,
    [preferNativeCoercionFunctions.name]: preferNativeCoercionFunctions,
    [preferNegativeIndex.name]: preferNegativeIndex,
    [preferObjectFromEntries.name]: preferObjectFromEntries,
    [preferOptionalCatchBinding.name]: preferOptionalCatchBinding,
    [preferPrototypeMethods.name]: preferPrototypeMethods,
    [preferQuerySelector.name]: preferQuerySelector,
    [preferReflectApply.name]: preferReflectApply,
    [preferRegexpTest.name]: preferRegexpTest,
    [preferSetHas.name]: preferSetHas,
    [preferSetSize.name]: preferSetSize,
    [preferSpread.name]: preferSpread,
    [preferStringRaw.name]: preferStringRaw,
    [preferStringReplaceAll.name]: preferStringReplaceAll,
    [preferStringSlice.name]: preferStringSlice,
    [preferStringStartsEndsWith.name]: preferStringStartsEndsWith,
    [preferStringTrimStartEnd.name]: preferStringTrimStartEnd,
    [preferStructuredClone.name]: preferStructuredClone,
    [preferSwitch.name]: preferSwitch,
    [preferTopLevelAwait.name]: preferTopLevelAwait,
    [preferTypeError.name]: preferTypeError,
    [relativeUrlStyle.name]: relativeUrlStyle,
    [requireArrayJoinSeparator.name]: requireArrayJoinSeparator,
    [requireNumberToFixedDigitsArgument.name]: requireNumberToFixedDigitsArgument,
    [requirePostMessageTargetOrigin.name]: requirePostMessageTargetOrigin,
    [stringContent.name]: stringContent,
    [switchCaseBraces.name]: switchCaseBraces,
    [templateIndent.name]: templateIndent,
    [textEncodingIdentifierCase.name]: textEncodingIdentifierCase,
    [throwNewError.name]: throwNewError,
    [consistentTemplateLiteralEscape.name]: consistentTemplateLiteralEscape,
    [isolatedFunctions.name]: isolatedFunctions,
    [noArrayReverse.name]: noArrayReverse,
    [noArraySort.name]: noArraySort,
    [noImmediateMutation.name]: noImmediateMutation,
    [noUnnecessaryArrayFlatDepth.name]: noUnnecessaryArrayFlatDepth,
    [noUnnecessaryArraySpliceCount.name]: noUnnecessaryArraySpliceCount,
    [noUnnecessarySliceEnd.name]: noUnnecessarySliceEnd,
    [noUselessCollectionArgument.name]: noUselessCollectionArgument,
    [noUselessErrorCaptureStackTrace.name]: noUselessErrorCaptureStackTrace,
    [noUselessIteratorToArray.name]: noUselessIteratorToArray,
    [preferBigintLiterals.name]: preferBigintLiterals,
    [preferClassFields.name]: preferClassFields,
    [preferClasslistToggle.name]: preferClasslistToggle,
    [preferImportMetaProperties.name]: preferImportMetaProperties,
    [preferResponseStaticJson.name]: preferResponseStaticJson,
    [preferSimpleConditionFirst.name]: preferSimpleConditionFirst,
    [preferSingleCall.name]: preferSingleCall,
    [requireModuleAttributes.name]: requireModuleAttributes,
    [requireModuleSpecifiers.name]: requireModuleSpecifiers,
    [switchCaseBreakPosition.name]: switchCaseBreakPosition,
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
