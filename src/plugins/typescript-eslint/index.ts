import type { PluginData } from "../../types.js";
import { rule as noExplicitAny } from "./rules/no-explicit-any/rule.js";
import { rule as noUnusedVars } from "./rules/no-unused-vars/rule.js";
import { rule as noShadow } from "./rules/no-shadow/rule.js";
import { rule as noFloatingPromises } from "./rules/no-floating-promises/rule.js";
import { rule as noMisusedPromises } from "./rules/no-misused-promises/rule.js";
import { rule as consistentTypeImports } from "./rules/consistent-type-imports/rule.js";
import { rule as preferNullishCoalescing } from "./rules/prefer-nullish-coalescing/rule.js";
import { rule as noUnnecessaryCondition } from "./rules/no-unnecessary-condition/rule.js";
import { rule as strictBooleanExpressions } from "./rules/strict-boolean-expressions/rule.js";
import { rule as noUnsafeAssignment } from "./rules/no-unsafe-assignment/rule.js";
import { rule as noUnsafeCall } from "./rules/no-unsafe-call/rule.js";
import { rule as noUnsafeReturn } from "./rules/no-unsafe-return/rule.js";
import { rule as namingConvention } from "./rules/naming-convention/rule.js";
import { rule as noImpliedEval } from "./rules/no-implied-eval/rule.js";
import { rule as adjacentOverloadSignatures } from "./rules/adjacent-overload-signatures/rule.js";
import { rule as arrayType } from "./rules/array-type/rule.js";
import { rule as awaitThenable } from "./rules/await-thenable/rule.js";
import { rule as banTsComment } from "./rules/ban-ts-comment/rule.js";
import { rule as banTslintComment } from "./rules/ban-tslint-comment/rule.js";
import { rule as classLiteralPropertyStyle } from "./rules/class-literal-property-style/rule.js";
import { rule as classMethodsUseThis } from "./rules/class-methods-use-this/rule.js";
import { rule as consistentGenericConstructors } from "./rules/consistent-generic-constructors/rule.js";
import { rule as consistentIndexedObjectStyle } from "./rules/consistent-indexed-object-style/rule.js";
import { rule as consistentReturn } from "./rules/consistent-return/rule.js";
import { rule as consistentTypeAssertions } from "./rules/consistent-type-assertions/rule.js";
import { rule as consistentTypeDefinitions } from "./rules/consistent-type-definitions/rule.js";
import { rule as consistentTypeExports } from "./rules/consistent-type-exports/rule.js";
import { rule as defaultParamLast } from "./rules/default-param-last/rule.js";
import { rule as dotNotation } from "./rules/dot-notation/rule.js";
import { rule as explicitFunctionReturnType } from "./rules/explicit-function-return-type/rule.js";
import { rule as explicitMemberAccessibility } from "./rules/explicit-member-accessibility/rule.js";
import { rule as explicitModuleBoundaryTypes } from "./rules/explicit-module-boundary-types/rule.js";
import { rule as initDeclarations } from "./rules/init-declarations/rule.js";
import { rule as maxParams } from "./rules/max-params/rule.js";
import { rule as memberOrdering } from "./rules/member-ordering/rule.js";
import { rule as methodSignatureStyle } from "./rules/method-signature-style/rule.js";
import { rule as noArrayConstructor } from "./rules/no-array-constructor/rule.js";
import { rule as noArrayDelete } from "./rules/no-array-delete/rule.js";
import { rule as noBaseToString } from "./rules/no-base-to-string/rule.js";
import { rule as noConfusingNonNullAssertion } from "./rules/no-confusing-non-null-assertion/rule.js";
import { rule as noConfusingVoidExpression } from "./rules/no-confusing-void-expression/rule.js";
import { rule as noDeprecated } from "./rules/no-deprecated/rule.js";
import { rule as noDupeClassMembers } from "./rules/no-dupe-class-members/rule.js";
import { rule as noDuplicateEnumValues } from "./rules/no-duplicate-enum-values/rule.js";
import { rule as noDuplicateTypeConstituents } from "./rules/no-duplicate-type-constituents/rule.js";
import { rule as noDynamicDelete } from "./rules/no-dynamic-delete/rule.js";
import { rule as noEmptyFunction } from "./rules/no-empty-function/rule.js";
import { rule as noEmptyInterface } from "./rules/no-empty-interface/rule.js";
import { rule as noEmptyObjectType } from "./rules/no-empty-object-type/rule.js";
import { rule as noExtraNonNullAssertion } from "./rules/no-extra-non-null-assertion/rule.js";
import { rule as noExtraneousClass } from "./rules/no-extraneous-class/rule.js";
import { rule as noForInArray } from "./rules/no-for-in-array/rule.js";
import { rule as noImportTypeSideEffects } from "./rules/no-import-type-side-effects/rule.js";
import { rule as noInferrableTypes } from "./rules/no-inferrable-types/rule.js";
import { rule as noInvalidThis } from "./rules/no-invalid-this/rule.js";
import { rule as noInvalidVoidType } from "./rules/no-invalid-void-type/rule.js";
import { rule as noLoopFunc } from "./rules/no-loop-func/rule.js";
import { rule as noLossOfPrecision } from "./rules/no-loss-of-precision/rule.js";
import { rule as noMagicNumbers } from "./rules/no-magic-numbers/rule.js";
import { rule as noMeaninglessVoidOperator } from "./rules/no-meaningless-void-operator/rule.js";
import { rule as noMisusedNew } from "./rules/no-misused-new/rule.js";
import { rule as noMisusedSpread } from "./rules/no-misused-spread/rule.js";
import { rule as noMixedEnums } from "./rules/no-mixed-enums/rule.js";
import { rule as noNamespace } from "./rules/no-namespace/rule.js";
import { rule as noNonNullAssertedNullishCoalescing } from "./rules/no-non-null-asserted-nullish-coalescing/rule.js";
import { rule as noNonNullAssertedOptionalChain } from "./rules/no-non-null-asserted-optional-chain/rule.js";
import { rule as noNonNullAssertion } from "./rules/no-non-null-assertion/rule.js";
import { rule as noRedeclare } from "./rules/no-redeclare/rule.js";
import { rule as noRedundantTypeConstituents } from "./rules/no-redundant-type-constituents/rule.js";
import { rule as noRequireImports } from "./rules/no-require-imports/rule.js";
import { rule as noRestrictedImports } from "./rules/no-restricted-imports/rule.js";
import { rule as noRestrictedTypes } from "./rules/no-restricted-types/rule.js";
import { rule as noThisAlias } from "./rules/no-this-alias/rule.js";
import { rule as noTypeAlias } from "./rules/no-type-alias/rule.js";
import { rule as noUnnecessaryBooleanLiteralCompare } from "./rules/no-unnecessary-boolean-literal-compare/rule.js";
import { rule as noUnnecessaryParameterPropertyAssignment } from "./rules/no-unnecessary-parameter-property-assignment/rule.js";
import { rule as noUnnecessaryQualifier } from "./rules/no-unnecessary-qualifier/rule.js";
import { rule as noUnnecessaryTemplateExpression } from "./rules/no-unnecessary-template-expression/rule.js";
import { rule as noUnnecessaryTypeArguments } from "./rules/no-unnecessary-type-arguments/rule.js";
import { rule as noUnnecessaryTypeAssertion } from "./rules/no-unnecessary-type-assertion/rule.js";
import { rule as noUnnecessaryTypeConstraint } from "./rules/no-unnecessary-type-constraint/rule.js";
import { rule as noUnnecessaryTypeConversion } from "./rules/no-unnecessary-type-conversion/rule.js";
import { rule as noUnnecessaryTypeParameters } from "./rules/no-unnecessary-type-parameters/rule.js";
import { rule as noUnsafeArgument } from "./rules/no-unsafe-argument/rule.js";
import { rule as noUnsafeDeclarationMerging } from "./rules/no-unsafe-declaration-merging/rule.js";
import { rule as noUnsafeEnumComparison } from "./rules/no-unsafe-enum-comparison/rule.js";
import { rule as noUnsafeFunctionType } from "./rules/no-unsafe-function-type/rule.js";
import { rule as noUnsafeMemberAccess } from "./rules/no-unsafe-member-access/rule.js";
import { rule as noUnsafeTypeAssertion } from "./rules/no-unsafe-type-assertion/rule.js";
import { rule as noUnsafeUnaryMinus } from "./rules/no-unsafe-unary-minus/rule.js";
import { rule as noUnusedExpressions } from "./rules/no-unused-expressions/rule.js";
import { rule as noUnusedPrivateClassMembers } from "./rules/no-unused-private-class-members/rule.js";
import { rule as noUseBeforeDefine } from "./rules/no-use-before-define/rule.js";
import { rule as noUselessConstructor } from "./rules/no-useless-constructor/rule.js";
import { rule as noUselessDefaultAssignment } from "./rules/no-useless-default-assignment/rule.js";
import { rule as noUselessEmptyExport } from "./rules/no-useless-empty-export/rule.js";
import { rule as noVarRequires } from "./rules/no-var-requires/rule.js";
import { rule as noWrapperObjectTypes } from "./rules/no-wrapper-object-types/rule.js";
import { rule as nonNullableTypeAssertionStyle } from "./rules/non-nullable-type-assertion-style/rule.js";
import { rule as onlyThrowError } from "./rules/only-throw-error/rule.js";
import { rule as parameterProperties } from "./rules/parameter-properties/rule.js";
import { rule as preferAsConst } from "./rules/prefer-as-const/rule.js";
import { rule as preferDestructuring } from "./rules/prefer-destructuring/rule.js";
import { rule as preferEnumInitializers } from "./rules/prefer-enum-initializers/rule.js";
import { rule as preferFind } from "./rules/prefer-find/rule.js";
import { rule as preferForOf } from "./rules/prefer-for-of/rule.js";
import { rule as preferFunctionType } from "./rules/prefer-function-type/rule.js";
import { rule as preferIncludes } from "./rules/prefer-includes/rule.js";
import { rule as preferLiteralEnumMember } from "./rules/prefer-literal-enum-member/rule.js";
import { rule as preferNamespaceKeyword } from "./rules/prefer-namespace-keyword/rule.js";
import { rule as preferOptionalChain } from "./rules/prefer-optional-chain/rule.js";
import { rule as preferPromiseRejectErrors } from "./rules/prefer-promise-reject-errors/rule.js";
import { rule as preferReadonly } from "./rules/prefer-readonly/rule.js";
import { rule as preferReadonlyParameterTypes } from "./rules/prefer-readonly-parameter-types/rule.js";
import { rule as preferReduceTypeParameter } from "./rules/prefer-reduce-type-parameter/rule.js";
import { rule as preferRegexpExec } from "./rules/prefer-regexp-exec/rule.js";
import { rule as preferReturnThisType } from "./rules/prefer-return-this-type/rule.js";
import { rule as preferStringStartsEndsWith } from "./rules/prefer-string-starts-ends-with/rule.js";
import { rule as preferTsExpectError } from "./rules/prefer-ts-expect-error/rule.js";
import { rule as promiseFunctionAsync } from "./rules/promise-function-async/rule.js";
import { rule as relatedGetterSetterPairs } from "./rules/related-getter-setter-pairs/rule.js";
import { rule as requireArraySortCompare } from "./rules/require-array-sort-compare/rule.js";
import { rule as requireAwait } from "./rules/require-await/rule.js";
import { rule as restrictPlusOperands } from "./rules/restrict-plus-operands/rule.js";
import { rule as restrictTemplateExpressions } from "./rules/restrict-template-expressions/rule.js";
import { rule as returnAwait } from "./rules/return-await/rule.js";
import { rule as sortTypeConstituents } from "./rules/sort-type-constituents/rule.js";
import { rule as strictVoidReturn } from "./rules/strict-void-return/rule.js";
import { rule as switchExhaustivenessCheck } from "./rules/switch-exhaustiveness-check/rule.js";
import { rule as tripleSlashReference } from "./rules/triple-slash-reference/rule.js";
import { rule as typedef } from "./rules/typedef/rule.js";
import { rule as unboundMethod } from "./rules/unbound-method/rule.js";
import { rule as unifiedSignatures } from "./rules/unified-signatures/rule.js";
import { rule as useUnknownInCatchCallbackVariable } from "./rules/use-unknown-in-catch-callback-variable/rule.js";

export const typescriptEslint: PluginData = {
  name: "@typescript-eslint",
  packageName: "typescript-eslint",
  description: "TypeScript-specific linting rules for ESLint",
  url: "https://typescript-eslint.io/",
  npmUrl: "https://www.npmjs.com/package/typescript-eslint",
  verifiedVersion: "8.56.1",
  rules: {
    [noExplicitAny.name]: noExplicitAny,
    [noUnusedVars.name]: noUnusedVars,
    [noShadow.name]: noShadow,
    [noFloatingPromises.name]: noFloatingPromises,
    [noMisusedPromises.name]: noMisusedPromises,
    [consistentTypeImports.name]: consistentTypeImports,
    [preferNullishCoalescing.name]: preferNullishCoalescing,
    [noUnnecessaryCondition.name]: noUnnecessaryCondition,
    [strictBooleanExpressions.name]: strictBooleanExpressions,
    [noUnsafeAssignment.name]: noUnsafeAssignment,
    [noUnsafeCall.name]: noUnsafeCall,
    [noUnsafeReturn.name]: noUnsafeReturn,
    [namingConvention.name]: namingConvention,
    [noImpliedEval.name]: noImpliedEval,
    [adjacentOverloadSignatures.name]: adjacentOverloadSignatures,
    [arrayType.name]: arrayType,
    [awaitThenable.name]: awaitThenable,
    [banTsComment.name]: banTsComment,
    [banTslintComment.name]: banTslintComment,
    [classLiteralPropertyStyle.name]: classLiteralPropertyStyle,
    [classMethodsUseThis.name]: classMethodsUseThis,
    [consistentGenericConstructors.name]: consistentGenericConstructors,
    [consistentIndexedObjectStyle.name]: consistentIndexedObjectStyle,
    [consistentReturn.name]: consistentReturn,
    [consistentTypeAssertions.name]: consistentTypeAssertions,
    [consistentTypeDefinitions.name]: consistentTypeDefinitions,
    [consistentTypeExports.name]: consistentTypeExports,
    [defaultParamLast.name]: defaultParamLast,
    [dotNotation.name]: dotNotation,
    [explicitFunctionReturnType.name]: explicitFunctionReturnType,
    [explicitMemberAccessibility.name]: explicitMemberAccessibility,
    [explicitModuleBoundaryTypes.name]: explicitModuleBoundaryTypes,
    [initDeclarations.name]: initDeclarations,
    [maxParams.name]: maxParams,
    [memberOrdering.name]: memberOrdering,
    [methodSignatureStyle.name]: methodSignatureStyle,
    [noArrayConstructor.name]: noArrayConstructor,
    [noArrayDelete.name]: noArrayDelete,
    [noBaseToString.name]: noBaseToString,
    [noConfusingNonNullAssertion.name]: noConfusingNonNullAssertion,
    [noConfusingVoidExpression.name]: noConfusingVoidExpression,
    [noDeprecated.name]: noDeprecated,
    [noDupeClassMembers.name]: noDupeClassMembers,
    [noDuplicateEnumValues.name]: noDuplicateEnumValues,
    [noDuplicateTypeConstituents.name]: noDuplicateTypeConstituents,
    [noDynamicDelete.name]: noDynamicDelete,
    [noEmptyFunction.name]: noEmptyFunction,
    [noEmptyInterface.name]: noEmptyInterface,
    [noEmptyObjectType.name]: noEmptyObjectType,
    [noExtraNonNullAssertion.name]: noExtraNonNullAssertion,
    [noExtraneousClass.name]: noExtraneousClass,
    [noForInArray.name]: noForInArray,
    [noImportTypeSideEffects.name]: noImportTypeSideEffects,
    [noInferrableTypes.name]: noInferrableTypes,
    [noInvalidThis.name]: noInvalidThis,
    [noInvalidVoidType.name]: noInvalidVoidType,
    [noLoopFunc.name]: noLoopFunc,
    [noLossOfPrecision.name]: noLossOfPrecision,
    [noMagicNumbers.name]: noMagicNumbers,
    [noMeaninglessVoidOperator.name]: noMeaninglessVoidOperator,
    [noMisusedNew.name]: noMisusedNew,
    [noMisusedSpread.name]: noMisusedSpread,
    [noMixedEnums.name]: noMixedEnums,
    [noNamespace.name]: noNamespace,
    [noNonNullAssertedNullishCoalescing.name]: noNonNullAssertedNullishCoalescing,
    [noNonNullAssertedOptionalChain.name]: noNonNullAssertedOptionalChain,
    [noNonNullAssertion.name]: noNonNullAssertion,
    [noRedeclare.name]: noRedeclare,
    [noRedundantTypeConstituents.name]: noRedundantTypeConstituents,
    [noRequireImports.name]: noRequireImports,
    [noRestrictedImports.name]: noRestrictedImports,
    [noRestrictedTypes.name]: noRestrictedTypes,
    [noThisAlias.name]: noThisAlias,
    [noTypeAlias.name]: noTypeAlias,
    [noUnnecessaryBooleanLiteralCompare.name]: noUnnecessaryBooleanLiteralCompare,
    [noUnnecessaryParameterPropertyAssignment.name]: noUnnecessaryParameterPropertyAssignment,
    [noUnnecessaryQualifier.name]: noUnnecessaryQualifier,
    [noUnnecessaryTemplateExpression.name]: noUnnecessaryTemplateExpression,
    [noUnnecessaryTypeArguments.name]: noUnnecessaryTypeArguments,
    [noUnnecessaryTypeAssertion.name]: noUnnecessaryTypeAssertion,
    [noUnnecessaryTypeConstraint.name]: noUnnecessaryTypeConstraint,
    [noUnnecessaryTypeConversion.name]: noUnnecessaryTypeConversion,
    [noUnnecessaryTypeParameters.name]: noUnnecessaryTypeParameters,
    [noUnsafeArgument.name]: noUnsafeArgument,
    [noUnsafeDeclarationMerging.name]: noUnsafeDeclarationMerging,
    [noUnsafeEnumComparison.name]: noUnsafeEnumComparison,
    [noUnsafeFunctionType.name]: noUnsafeFunctionType,
    [noUnsafeMemberAccess.name]: noUnsafeMemberAccess,
    [noUnsafeTypeAssertion.name]: noUnsafeTypeAssertion,
    [noUnsafeUnaryMinus.name]: noUnsafeUnaryMinus,
    [noUnusedExpressions.name]: noUnusedExpressions,
    [noUnusedPrivateClassMembers.name]: noUnusedPrivateClassMembers,
    [noUseBeforeDefine.name]: noUseBeforeDefine,
    [noUselessConstructor.name]: noUselessConstructor,
    [noUselessDefaultAssignment.name]: noUselessDefaultAssignment,
    [noUselessEmptyExport.name]: noUselessEmptyExport,
    [noVarRequires.name]: noVarRequires,
    [noWrapperObjectTypes.name]: noWrapperObjectTypes,
    [nonNullableTypeAssertionStyle.name]: nonNullableTypeAssertionStyle,
    [onlyThrowError.name]: onlyThrowError,
    [parameterProperties.name]: parameterProperties,
    [preferAsConst.name]: preferAsConst,
    [preferDestructuring.name]: preferDestructuring,
    [preferEnumInitializers.name]: preferEnumInitializers,
    [preferFind.name]: preferFind,
    [preferForOf.name]: preferForOf,
    [preferFunctionType.name]: preferFunctionType,
    [preferIncludes.name]: preferIncludes,
    [preferLiteralEnumMember.name]: preferLiteralEnumMember,
    [preferNamespaceKeyword.name]: preferNamespaceKeyword,
    [preferOptionalChain.name]: preferOptionalChain,
    [preferPromiseRejectErrors.name]: preferPromiseRejectErrors,
    [preferReadonly.name]: preferReadonly,
    [preferReadonlyParameterTypes.name]: preferReadonlyParameterTypes,
    [preferReduceTypeParameter.name]: preferReduceTypeParameter,
    [preferRegexpExec.name]: preferRegexpExec,
    [preferReturnThisType.name]: preferReturnThisType,
    [preferStringStartsEndsWith.name]: preferStringStartsEndsWith,
    [preferTsExpectError.name]: preferTsExpectError,
    [promiseFunctionAsync.name]: promiseFunctionAsync,
    [relatedGetterSetterPairs.name]: relatedGetterSetterPairs,
    [requireArraySortCompare.name]: requireArraySortCompare,
    [requireAwait.name]: requireAwait,
    [restrictPlusOperands.name]: restrictPlusOperands,
    [restrictTemplateExpressions.name]: restrictTemplateExpressions,
    [returnAwait.name]: returnAwait,
    [sortTypeConstituents.name]: sortTypeConstituents,
    [strictVoidReturn.name]: strictVoidReturn,
    [switchExhaustivenessCheck.name]: switchExhaustivenessCheck,
    [tripleSlashReference.name]: tripleSlashReference,
    [typedef.name]: typedef,
    [unboundMethod.name]: unboundMethod,
    [unifiedSignatures.name]: unifiedSignatures,
    [useUnknownInCatchCallbackVariable.name]: useUnknownInCatchCallbackVariable,
  },
  configs: {
    recommended: {
      name: "recommended",
      description: "Recommended rules for TypeScript codebases",
      rules: {
        "no-explicit-any": "error",
        "no-unused-vars": "error",
        "no-floating-promises": "error",
        "no-misused-promises": "error",
        "no-unsafe-assignment": "error",
        "no-unsafe-call": "error",
        "no-unsafe-return": "error",
        "no-implied-eval": "error",
      },
    },
    strict: {
      name: "strict",
      description:
        "Stricter rules on top of recommended for maximum type safety",
      rules: {
        "no-explicit-any": "error",
        "no-unused-vars": "error",
        "no-floating-promises": "error",
        "no-misused-promises": "error",
        "no-unsafe-assignment": "error",
        "no-unsafe-call": "error",
        "no-unsafe-return": "error",
        "no-implied-eval": "error",
        "no-unnecessary-condition": "error",
      },
    },
    stylistic: {
      name: "stylistic",
      description: "Stylistic rules for consistent TypeScript code style",
      rules: {
        "consistent-type-imports": "error",
        "prefer-nullish-coalescing": "error",
      },
    },
  },
};
