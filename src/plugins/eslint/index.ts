import type { PluginData } from "../../types.js";
import { rule as noConsole } from "./rules/no-console/rule.js";
import { rule as noDebugger } from "./rules/no-debugger/rule.js";
import { rule as noUnusedVars } from "./rules/no-unused-vars/rule.js";
import { rule as noUndef } from "./rules/no-undef/rule.js";
import { rule as eqeqeq } from "./rules/eqeqeq/rule.js";
import { rule as curly } from "./rules/curly/rule.js";
import { rule as noVar } from "./rules/no-var/rule.js";
import { rule as preferConst } from "./rules/prefer-const/rule.js";
import { rule as noShadow } from "./rules/no-shadow/rule.js";
import { rule as noDuplicateImports } from "./rules/no-duplicate-imports/rule.js";
import { rule as noEval } from "./rules/no-eval/rule.js";
import { rule as noImpliedEval } from "./rules/no-implied-eval/rule.js";
import { rule as noRestrictedSyntax } from "./rules/no-restricted-syntax/rule.js";
import { rule as noEmpty } from "./rules/no-empty/rule.js";
import { rule as noConstantCondition } from "./rules/no-constant-condition/rule.js";
import { rule as preferTemplate } from "./rules/prefer-template/rule.js";
import { rule as noElseReturn } from "./rules/no-else-return/rule.js";
import { rule as noUselessReturn } from "./rules/no-useless-return/rule.js";
import { rule as accessorPairs } from "./rules/accessor-pairs/rule.js";
import { rule as arrayBracketNewline } from "./rules/array-bracket-newline/rule.js";
import { rule as arrayBracketSpacing } from "./rules/array-bracket-spacing/rule.js";
import { rule as arrayCallbackReturn } from "./rules/array-callback-return/rule.js";
import { rule as arrayElementNewline } from "./rules/array-element-newline/rule.js";
import { rule as arrowBodyStyle } from "./rules/arrow-body-style/rule.js";
import { rule as arrowParens } from "./rules/arrow-parens/rule.js";
import { rule as arrowSpacing } from "./rules/arrow-spacing/rule.js";
import { rule as blockScopedVar } from "./rules/block-scoped-var/rule.js";
import { rule as blockSpacing } from "./rules/block-spacing/rule.js";
import { rule as braceStyle } from "./rules/brace-style/rule.js";
import { rule as callbackReturn } from "./rules/callback-return/rule.js";
import { rule as camelcase } from "./rules/camelcase/rule.js";
import { rule as capitalizedComments } from "./rules/capitalized-comments/rule.js";
import { rule as classMethodsUseThis } from "./rules/class-methods-use-this/rule.js";
import { rule as commaDangle } from "./rules/comma-dangle/rule.js";
import { rule as commaSpacing } from "./rules/comma-spacing/rule.js";
import { rule as commaStyle } from "./rules/comma-style/rule.js";
import { rule as complexity } from "./rules/complexity/rule.js";
import { rule as computedPropertySpacing } from "./rules/computed-property-spacing/rule.js";
import { rule as consistentReturn } from "./rules/consistent-return/rule.js";
import { rule as consistentThis } from "./rules/consistent-this/rule.js";
import { rule as constructorSuper } from "./rules/constructor-super/rule.js";
import { rule as defaultCase } from "./rules/default-case/rule.js";
import { rule as defaultCaseLast } from "./rules/default-case-last/rule.js";
import { rule as defaultParamLast } from "./rules/default-param-last/rule.js";
import { rule as dotLocation } from "./rules/dot-location/rule.js";
import { rule as dotNotation } from "./rules/dot-notation/rule.js";
import { rule as eolLast } from "./rules/eol-last/rule.js";
import { rule as forDirection } from "./rules/for-direction/rule.js";
import { rule as funcCallSpacing } from "./rules/func-call-spacing/rule.js";
import { rule as funcNameMatching } from "./rules/func-name-matching/rule.js";
import { rule as funcNames } from "./rules/func-names/rule.js";
import { rule as funcStyle } from "./rules/func-style/rule.js";
import { rule as functionCallArgumentNewline } from "./rules/function-call-argument-newline/rule.js";
import { rule as functionParenNewline } from "./rules/function-paren-newline/rule.js";
import { rule as generatorStarSpacing } from "./rules/generator-star-spacing/rule.js";
import { rule as getterReturn } from "./rules/getter-return/rule.js";
import { rule as globalRequire } from "./rules/global-require/rule.js";
import { rule as groupedAccessorPairs } from "./rules/grouped-accessor-pairs/rule.js";
import { rule as guardForIn } from "./rules/guard-for-in/rule.js";
import { rule as handleCallbackErr } from "./rules/handle-callback-err/rule.js";
import { rule as idBlacklist } from "./rules/id-blacklist/rule.js";
import { rule as idDenylist } from "./rules/id-denylist/rule.js";
import { rule as idLength } from "./rules/id-length/rule.js";
import { rule as idMatch } from "./rules/id-match/rule.js";
import { rule as implicitArrowLinebreak } from "./rules/implicit-arrow-linebreak/rule.js";
import { rule as indent } from "./rules/indent/rule.js";
import { rule as indentLegacy } from "./rules/indent-legacy/rule.js";
import { rule as initDeclarations } from "./rules/init-declarations/rule.js";
import { rule as jsxQuotes } from "./rules/jsx-quotes/rule.js";
import { rule as keySpacing } from "./rules/key-spacing/rule.js";
import { rule as keywordSpacing } from "./rules/keyword-spacing/rule.js";
import { rule as lineCommentPosition } from "./rules/line-comment-position/rule.js";
import { rule as linebreakStyle } from "./rules/linebreak-style/rule.js";
import { rule as linesAroundComment } from "./rules/lines-around-comment/rule.js";
import { rule as linesAroundDirective } from "./rules/lines-around-directive/rule.js";
import { rule as linesBetweenClassMembers } from "./rules/lines-between-class-members/rule.js";
import { rule as logicalAssignmentOperators } from "./rules/logical-assignment-operators/rule.js";
import { rule as maxClassesPerFile } from "./rules/max-classes-per-file/rule.js";
import { rule as maxDepth } from "./rules/max-depth/rule.js";
import { rule as maxLen } from "./rules/max-len/rule.js";
import { rule as maxLines } from "./rules/max-lines/rule.js";
import { rule as maxLinesPerFunction } from "./rules/max-lines-per-function/rule.js";
import { rule as maxNestedCallbacks } from "./rules/max-nested-callbacks/rule.js";
import { rule as maxParams } from "./rules/max-params/rule.js";
import { rule as maxStatements } from "./rules/max-statements/rule.js";
import { rule as maxStatementsPerLine } from "./rules/max-statements-per-line/rule.js";
import { rule as multilineCommentStyle } from "./rules/multiline-comment-style/rule.js";
import { rule as multilineTernary } from "./rules/multiline-ternary/rule.js";
import { rule as newCap } from "./rules/new-cap/rule.js";
import { rule as newParens } from "./rules/new-parens/rule.js";
import { rule as newlineAfterVar } from "./rules/newline-after-var/rule.js";
import { rule as newlineBeforeReturn } from "./rules/newline-before-return/rule.js";
import { rule as newlinePerChainedCall } from "./rules/newline-per-chained-call/rule.js";
import { rule as noAlert } from "./rules/no-alert/rule.js";
import { rule as noArrayConstructor } from "./rules/no-array-constructor/rule.js";
import { rule as noAsyncPromiseExecutor } from "./rules/no-async-promise-executor/rule.js";
import { rule as noAwaitInLoop } from "./rules/no-await-in-loop/rule.js";
import { rule as noBitwise } from "./rules/no-bitwise/rule.js";
import { rule as noBufferConstructor } from "./rules/no-buffer-constructor/rule.js";
import { rule as noCaller } from "./rules/no-caller/rule.js";
import { rule as noCaseDeclarations } from "./rules/no-case-declarations/rule.js";
import { rule as noCatchShadow } from "./rules/no-catch-shadow/rule.js";
import { rule as noClassAssign } from "./rules/no-class-assign/rule.js";
import { rule as noCompareNegZero } from "./rules/no-compare-neg-zero/rule.js";
import { rule as noCondAssign } from "./rules/no-cond-assign/rule.js";
import { rule as noConfusingArrow } from "./rules/no-confusing-arrow/rule.js";
import { rule as noConstAssign } from "./rules/no-const-assign/rule.js";
import { rule as noConstantBinaryExpression } from "./rules/no-constant-binary-expression/rule.js";
import { rule as noConstructorReturn } from "./rules/no-constructor-return/rule.js";
import { rule as noContinue } from "./rules/no-continue/rule.js";
import { rule as noControlRegex } from "./rules/no-control-regex/rule.js";
import { rule as noDeleteVar } from "./rules/no-delete-var/rule.js";
import { rule as noDivRegex } from "./rules/no-div-regex/rule.js";
import { rule as noDupeArgs } from "./rules/no-dupe-args/rule.js";
import { rule as noDupeClassMembers } from "./rules/no-dupe-class-members/rule.js";
import { rule as noDupeElseIf } from "./rules/no-dupe-else-if/rule.js";
import { rule as noDupeKeys } from "./rules/no-dupe-keys/rule.js";
import { rule as noDuplicateCase } from "./rules/no-duplicate-case/rule.js";
import { rule as noEmptyCharacterClass } from "./rules/no-empty-character-class/rule.js";
import { rule as noEmptyFunction } from "./rules/no-empty-function/rule.js";
import { rule as noEmptyPattern } from "./rules/no-empty-pattern/rule.js";
import { rule as noEmptyStaticBlock } from "./rules/no-empty-static-block/rule.js";
import { rule as noEqNull } from "./rules/no-eq-null/rule.js";
import { rule as noExAssign } from "./rules/no-ex-assign/rule.js";
import { rule as noExtendNative } from "./rules/no-extend-native/rule.js";
import { rule as noExtraBind } from "./rules/no-extra-bind/rule.js";
import { rule as noExtraBooleanCast } from "./rules/no-extra-boolean-cast/rule.js";
import { rule as noExtraLabel } from "./rules/no-extra-label/rule.js";
import { rule as noExtraParens } from "./rules/no-extra-parens/rule.js";
import { rule as noExtraSemi } from "./rules/no-extra-semi/rule.js";
import { rule as noFallthrough } from "./rules/no-fallthrough/rule.js";
import { rule as noFloatingDecimal } from "./rules/no-floating-decimal/rule.js";
import { rule as noFuncAssign } from "./rules/no-func-assign/rule.js";
import { rule as noGlobalAssign } from "./rules/no-global-assign/rule.js";
import { rule as noImplicitCoercion } from "./rules/no-implicit-coercion/rule.js";
import { rule as noImplicitGlobals } from "./rules/no-implicit-globals/rule.js";
import { rule as noImportAssign } from "./rules/no-import-assign/rule.js";
import { rule as noInlineComments } from "./rules/no-inline-comments/rule.js";
import { rule as noInnerDeclarations } from "./rules/no-inner-declarations/rule.js";
import { rule as noInvalidRegexp } from "./rules/no-invalid-regexp/rule.js";
import { rule as noInvalidThis } from "./rules/no-invalid-this/rule.js";
import { rule as noIrregularWhitespace } from "./rules/no-irregular-whitespace/rule.js";
import { rule as noIterator } from "./rules/no-iterator/rule.js";
import { rule as noLabelVar } from "./rules/no-label-var/rule.js";
import { rule as noLabels } from "./rules/no-labels/rule.js";
import { rule as noLoneBlocks } from "./rules/no-lone-blocks/rule.js";
import { rule as noLonelyIf } from "./rules/no-lonely-if/rule.js";
import { rule as noLoopFunc } from "./rules/no-loop-func/rule.js";
import { rule as noLossOfPrecision } from "./rules/no-loss-of-precision/rule.js";
import { rule as noMagicNumbers } from "./rules/no-magic-numbers/rule.js";
import { rule as noMisleadingCharacterClass } from "./rules/no-misleading-character-class/rule.js";
import { rule as noMixedOperators } from "./rules/no-mixed-operators/rule.js";
import { rule as noMixedRequires } from "./rules/no-mixed-requires/rule.js";
import { rule as noMixedSpacesAndTabs } from "./rules/no-mixed-spaces-and-tabs/rule.js";
import { rule as noMultiAssign } from "./rules/no-multi-assign/rule.js";
import { rule as noMultiSpaces } from "./rules/no-multi-spaces/rule.js";
import { rule as noMultiStr } from "./rules/no-multi-str/rule.js";
import { rule as noMultipleEmptyLines } from "./rules/no-multiple-empty-lines/rule.js";
import { rule as noNativeReassign } from "./rules/no-native-reassign/rule.js";
import { rule as noNegatedCondition } from "./rules/no-negated-condition/rule.js";
import { rule as noNegatedInLhs } from "./rules/no-negated-in-lhs/rule.js";
import { rule as noNestedTernary } from "./rules/no-nested-ternary/rule.js";
import { rule as noNew } from "./rules/no-new/rule.js";
import { rule as noNewFunc } from "./rules/no-new-func/rule.js";
import { rule as noNewNativeNonconstructor } from "./rules/no-new-native-nonconstructor/rule.js";
import { rule as noNewObject } from "./rules/no-new-object/rule.js";
import { rule as noNewRequire } from "./rules/no-new-require/rule.js";
import { rule as noNewSymbol } from "./rules/no-new-symbol/rule.js";
import { rule as noNewWrappers } from "./rules/no-new-wrappers/rule.js";
import { rule as noNonoctalDecimalEscape } from "./rules/no-nonoctal-decimal-escape/rule.js";
import { rule as noObjCalls } from "./rules/no-obj-calls/rule.js";
import { rule as noObjectConstructor } from "./rules/no-object-constructor/rule.js";
import { rule as noOctal } from "./rules/no-octal/rule.js";
import { rule as noOctalEscape } from "./rules/no-octal-escape/rule.js";
import { rule as noParamReassign } from "./rules/no-param-reassign/rule.js";
import { rule as noPathConcat } from "./rules/no-path-concat/rule.js";
import { rule as noPlusplus } from "./rules/no-plusplus/rule.js";
import { rule as noProcessEnv } from "./rules/no-process-env/rule.js";
import { rule as noProcessExit } from "./rules/no-process-exit/rule.js";
import { rule as noPromiseExecutorReturn } from "./rules/no-promise-executor-return/rule.js";
import { rule as noProto } from "./rules/no-proto/rule.js";
import { rule as noPrototypeBuiltins } from "./rules/no-prototype-builtins/rule.js";
import { rule as noRedeclare } from "./rules/no-redeclare/rule.js";
import { rule as noRegexSpaces } from "./rules/no-regex-spaces/rule.js";
import { rule as noRestrictedExports } from "./rules/no-restricted-exports/rule.js";
import { rule as noRestrictedGlobals } from "./rules/no-restricted-globals/rule.js";
import { rule as noRestrictedImports } from "./rules/no-restricted-imports/rule.js";
import { rule as noRestrictedModules } from "./rules/no-restricted-modules/rule.js";
import { rule as noRestrictedProperties } from "./rules/no-restricted-properties/rule.js";
import { rule as noReturnAssign } from "./rules/no-return-assign/rule.js";
import { rule as noReturnAwait } from "./rules/no-return-await/rule.js";
import { rule as noScriptUrl } from "./rules/no-script-url/rule.js";
import { rule as noSelfAssign } from "./rules/no-self-assign/rule.js";
import { rule as noSelfCompare } from "./rules/no-self-compare/rule.js";
import { rule as noSequences } from "./rules/no-sequences/rule.js";
import { rule as noSetterReturn } from "./rules/no-setter-return/rule.js";
import { rule as noShadowRestrictedNames } from "./rules/no-shadow-restricted-names/rule.js";
import { rule as noSpacedFunc } from "./rules/no-spaced-func/rule.js";
import { rule as noSparseArrays } from "./rules/no-sparse-arrays/rule.js";
import { rule as noSync } from "./rules/no-sync/rule.js";
import { rule as noTabs } from "./rules/no-tabs/rule.js";
import { rule as noTemplateCurlyInString } from "./rules/no-template-curly-in-string/rule.js";
import { rule as noTernary } from "./rules/no-ternary/rule.js";
import { rule as noThisBeforeSuper } from "./rules/no-this-before-super/rule.js";
import { rule as noThrowLiteral } from "./rules/no-throw-literal/rule.js";
import { rule as noTrailingSpaces } from "./rules/no-trailing-spaces/rule.js";
import { rule as noUnassignedVars } from "./rules/no-unassigned-vars/rule.js";
import { rule as noUndefInit } from "./rules/no-undef-init/rule.js";
import { rule as noUndefined } from "./rules/no-undefined/rule.js";
import { rule as noUnderscoreDangle } from "./rules/no-underscore-dangle/rule.js";
import { rule as noUnexpectedMultiline } from "./rules/no-unexpected-multiline/rule.js";
import { rule as noUnmodifiedLoopCondition } from "./rules/no-unmodified-loop-condition/rule.js";
import { rule as noUnneededTernary } from "./rules/no-unneeded-ternary/rule.js";
import { rule as noUnreachable } from "./rules/no-unreachable/rule.js";
import { rule as noUnreachableLoop } from "./rules/no-unreachable-loop/rule.js";
import { rule as noUnsafeFinally } from "./rules/no-unsafe-finally/rule.js";
import { rule as noUnsafeNegation } from "./rules/no-unsafe-negation/rule.js";
import { rule as noUnsafeOptionalChaining } from "./rules/no-unsafe-optional-chaining/rule.js";
import { rule as noUnusedExpressions } from "./rules/no-unused-expressions/rule.js";
import { rule as noUnusedLabels } from "./rules/no-unused-labels/rule.js";
import { rule as noUnusedPrivateClassMembers } from "./rules/no-unused-private-class-members/rule.js";
import { rule as noUseBeforeDefine } from "./rules/no-use-before-define/rule.js";
import { rule as noUselessAssignment } from "./rules/no-useless-assignment/rule.js";
import { rule as noUselessBackreference } from "./rules/no-useless-backreference/rule.js";
import { rule as noUselessCall } from "./rules/no-useless-call/rule.js";
import { rule as noUselessCatch } from "./rules/no-useless-catch/rule.js";
import { rule as noUselessComputedKey } from "./rules/no-useless-computed-key/rule.js";
import { rule as noUselessConcat } from "./rules/no-useless-concat/rule.js";
import { rule as noUselessConstructor } from "./rules/no-useless-constructor/rule.js";
import { rule as noUselessEscape } from "./rules/no-useless-escape/rule.js";
import { rule as noUselessRename } from "./rules/no-useless-rename/rule.js";
import { rule as noVoid } from "./rules/no-void/rule.js";
import { rule as noWarningComments } from "./rules/no-warning-comments/rule.js";
import { rule as noWhitespaceBeforeProperty } from "./rules/no-whitespace-before-property/rule.js";
import { rule as noWith } from "./rules/no-with/rule.js";
import { rule as nonblockStatementBodyPosition } from "./rules/nonblock-statement-body-position/rule.js";
import { rule as objectCurlyNewline } from "./rules/object-curly-newline/rule.js";
import { rule as objectCurlySpacing } from "./rules/object-curly-spacing/rule.js";
import { rule as objectPropertyNewline } from "./rules/object-property-newline/rule.js";
import { rule as objectShorthand } from "./rules/object-shorthand/rule.js";
import { rule as oneVar } from "./rules/one-var/rule.js";
import { rule as oneVarDeclarationPerLine } from "./rules/one-var-declaration-per-line/rule.js";
import { rule as operatorAssignment } from "./rules/operator-assignment/rule.js";
import { rule as operatorLinebreak } from "./rules/operator-linebreak/rule.js";
import { rule as paddedBlocks } from "./rules/padded-blocks/rule.js";
import { rule as paddingLineBetweenStatements } from "./rules/padding-line-between-statements/rule.js";
import { rule as preferArrowCallback } from "./rules/prefer-arrow-callback/rule.js";
import { rule as preferDestructuring } from "./rules/prefer-destructuring/rule.js";
import { rule as preferExponentiationOperator } from "./rules/prefer-exponentiation-operator/rule.js";
import { rule as preferNamedCaptureGroup } from "./rules/prefer-named-capture-group/rule.js";
import { rule as preferNumericLiterals } from "./rules/prefer-numeric-literals/rule.js";
import { rule as preferObjectHasOwn } from "./rules/prefer-object-has-own/rule.js";
import { rule as preferObjectSpread } from "./rules/prefer-object-spread/rule.js";
import { rule as preferPromiseRejectErrors } from "./rules/prefer-promise-reject-errors/rule.js";
import { rule as preferReflect } from "./rules/prefer-reflect/rule.js";
import { rule as preferRegexLiterals } from "./rules/prefer-regex-literals/rule.js";
import { rule as preferRestParams } from "./rules/prefer-rest-params/rule.js";
import { rule as preferSpread } from "./rules/prefer-spread/rule.js";
import { rule as preserveCaughtError } from "./rules/preserve-caught-error/rule.js";
import { rule as quoteProps } from "./rules/quote-props/rule.js";
import { rule as quotes } from "./rules/quotes/rule.js";
import { rule as radix } from "./rules/radix/rule.js";
import { rule as requireAtomicUpdates } from "./rules/require-atomic-updates/rule.js";
import { rule as requireAwait } from "./rules/require-await/rule.js";
import { rule as requireUnicodeRegexp } from "./rules/require-unicode-regexp/rule.js";
import { rule as requireYield } from "./rules/require-yield/rule.js";
import { rule as restSpreadSpacing } from "./rules/rest-spread-spacing/rule.js";
import { rule as semi } from "./rules/semi/rule.js";
import { rule as semiSpacing } from "./rules/semi-spacing/rule.js";
import { rule as semiStyle } from "./rules/semi-style/rule.js";
import { rule as sortImports } from "./rules/sort-imports/rule.js";
import { rule as sortKeys } from "./rules/sort-keys/rule.js";
import { rule as sortVars } from "./rules/sort-vars/rule.js";
import { rule as spaceBeforeBlocks } from "./rules/space-before-blocks/rule.js";
import { rule as spaceBeforeFunctionParen } from "./rules/space-before-function-paren/rule.js";
import { rule as spaceInParens } from "./rules/space-in-parens/rule.js";
import { rule as spaceInfixOps } from "./rules/space-infix-ops/rule.js";
import { rule as spaceUnaryOps } from "./rules/space-unary-ops/rule.js";
import { rule as spacedComment } from "./rules/spaced-comment/rule.js";
import { rule as strict } from "./rules/strict/rule.js";
import { rule as switchColonSpacing } from "./rules/switch-colon-spacing/rule.js";
import { rule as symbolDescription } from "./rules/symbol-description/rule.js";
import { rule as templateCurlySpacing } from "./rules/template-curly-spacing/rule.js";
import { rule as templateTagSpacing } from "./rules/template-tag-spacing/rule.js";
import { rule as unicodeBom } from "./rules/unicode-bom/rule.js";
import { rule as useIsnan } from "./rules/use-isnan/rule.js";
import { rule as validTypeof } from "./rules/valid-typeof/rule.js";
import { rule as varsOnTop } from "./rules/vars-on-top/rule.js";
import { rule as wrapIife } from "./rules/wrap-iife/rule.js";
import { rule as wrapRegex } from "./rules/wrap-regex/rule.js";
import { rule as yieldStarSpacing } from "./rules/yield-star-spacing/rule.js";
import { rule as yoda } from "./rules/yoda/rule.js";

export const eslint: PluginData = {
  name: "eslint",
  packageName: "eslint",
  description: "ESLint core rules",
  url: "https://eslint.org/docs/latest/rules/",
  npmUrl: "https://www.npmjs.com/package/eslint",
  verifiedVersion: "9.39.4",
  rules: {
    [noConsole.name]: noConsole,
    [noDebugger.name]: noDebugger,
    [noUnusedVars.name]: noUnusedVars,
    [noUndef.name]: noUndef,
    [eqeqeq.name]: eqeqeq,
    [curly.name]: curly,
    [noVar.name]: noVar,
    [preferConst.name]: preferConst,
    [noShadow.name]: noShadow,
    [noDuplicateImports.name]: noDuplicateImports,
    [noEval.name]: noEval,
    [noImpliedEval.name]: noImpliedEval,
    [noRestrictedSyntax.name]: noRestrictedSyntax,
    [noEmpty.name]: noEmpty,
    [noConstantCondition.name]: noConstantCondition,
    [preferTemplate.name]: preferTemplate,
    [noElseReturn.name]: noElseReturn,
    [noUselessReturn.name]: noUselessReturn,
    [accessorPairs.name]: accessorPairs,
    [arrayBracketNewline.name]: arrayBracketNewline,
    [arrayBracketSpacing.name]: arrayBracketSpacing,
    [arrayCallbackReturn.name]: arrayCallbackReturn,
    [arrayElementNewline.name]: arrayElementNewline,
    [arrowBodyStyle.name]: arrowBodyStyle,
    [arrowParens.name]: arrowParens,
    [arrowSpacing.name]: arrowSpacing,
    [blockScopedVar.name]: blockScopedVar,
    [blockSpacing.name]: blockSpacing,
    [braceStyle.name]: braceStyle,
    [callbackReturn.name]: callbackReturn,
    [camelcase.name]: camelcase,
    [capitalizedComments.name]: capitalizedComments,
    [classMethodsUseThis.name]: classMethodsUseThis,
    [commaDangle.name]: commaDangle,
    [commaSpacing.name]: commaSpacing,
    [commaStyle.name]: commaStyle,
    [complexity.name]: complexity,
    [computedPropertySpacing.name]: computedPropertySpacing,
    [consistentReturn.name]: consistentReturn,
    [consistentThis.name]: consistentThis,
    [constructorSuper.name]: constructorSuper,
    [defaultCase.name]: defaultCase,
    [defaultCaseLast.name]: defaultCaseLast,
    [defaultParamLast.name]: defaultParamLast,
    [dotLocation.name]: dotLocation,
    [dotNotation.name]: dotNotation,
    [eolLast.name]: eolLast,
    [forDirection.name]: forDirection,
    [funcCallSpacing.name]: funcCallSpacing,
    [funcNameMatching.name]: funcNameMatching,
    [funcNames.name]: funcNames,
    [funcStyle.name]: funcStyle,
    [functionCallArgumentNewline.name]: functionCallArgumentNewline,
    [functionParenNewline.name]: functionParenNewline,
    [generatorStarSpacing.name]: generatorStarSpacing,
    [getterReturn.name]: getterReturn,
    [globalRequire.name]: globalRequire,
    [groupedAccessorPairs.name]: groupedAccessorPairs,
    [guardForIn.name]: guardForIn,
    [handleCallbackErr.name]: handleCallbackErr,
    [idBlacklist.name]: idBlacklist,
    [idDenylist.name]: idDenylist,
    [idLength.name]: idLength,
    [idMatch.name]: idMatch,
    [implicitArrowLinebreak.name]: implicitArrowLinebreak,
    [indent.name]: indent,
    [indentLegacy.name]: indentLegacy,
    [initDeclarations.name]: initDeclarations,
    [jsxQuotes.name]: jsxQuotes,
    [keySpacing.name]: keySpacing,
    [keywordSpacing.name]: keywordSpacing,
    [lineCommentPosition.name]: lineCommentPosition,
    [linebreakStyle.name]: linebreakStyle,
    [linesAroundComment.name]: linesAroundComment,
    [linesAroundDirective.name]: linesAroundDirective,
    [linesBetweenClassMembers.name]: linesBetweenClassMembers,
    [logicalAssignmentOperators.name]: logicalAssignmentOperators,
    [maxClassesPerFile.name]: maxClassesPerFile,
    [maxDepth.name]: maxDepth,
    [maxLen.name]: maxLen,
    [maxLines.name]: maxLines,
    [maxLinesPerFunction.name]: maxLinesPerFunction,
    [maxNestedCallbacks.name]: maxNestedCallbacks,
    [maxParams.name]: maxParams,
    [maxStatements.name]: maxStatements,
    [maxStatementsPerLine.name]: maxStatementsPerLine,
    [multilineCommentStyle.name]: multilineCommentStyle,
    [multilineTernary.name]: multilineTernary,
    [newCap.name]: newCap,
    [newParens.name]: newParens,
    [newlineAfterVar.name]: newlineAfterVar,
    [newlineBeforeReturn.name]: newlineBeforeReturn,
    [newlinePerChainedCall.name]: newlinePerChainedCall,
    [noAlert.name]: noAlert,
    [noArrayConstructor.name]: noArrayConstructor,
    [noAsyncPromiseExecutor.name]: noAsyncPromiseExecutor,
    [noAwaitInLoop.name]: noAwaitInLoop,
    [noBitwise.name]: noBitwise,
    [noBufferConstructor.name]: noBufferConstructor,
    [noCaller.name]: noCaller,
    [noCaseDeclarations.name]: noCaseDeclarations,
    [noCatchShadow.name]: noCatchShadow,
    [noClassAssign.name]: noClassAssign,
    [noCompareNegZero.name]: noCompareNegZero,
    [noCondAssign.name]: noCondAssign,
    [noConfusingArrow.name]: noConfusingArrow,
    [noConstAssign.name]: noConstAssign,
    [noConstantBinaryExpression.name]: noConstantBinaryExpression,
    [noConstructorReturn.name]: noConstructorReturn,
    [noContinue.name]: noContinue,
    [noControlRegex.name]: noControlRegex,
    [noDeleteVar.name]: noDeleteVar,
    [noDivRegex.name]: noDivRegex,
    [noDupeArgs.name]: noDupeArgs,
    [noDupeClassMembers.name]: noDupeClassMembers,
    [noDupeElseIf.name]: noDupeElseIf,
    [noDupeKeys.name]: noDupeKeys,
    [noDuplicateCase.name]: noDuplicateCase,
    [noEmptyCharacterClass.name]: noEmptyCharacterClass,
    [noEmptyFunction.name]: noEmptyFunction,
    [noEmptyPattern.name]: noEmptyPattern,
    [noEmptyStaticBlock.name]: noEmptyStaticBlock,
    [noEqNull.name]: noEqNull,
    [noExAssign.name]: noExAssign,
    [noExtendNative.name]: noExtendNative,
    [noExtraBind.name]: noExtraBind,
    [noExtraBooleanCast.name]: noExtraBooleanCast,
    [noExtraLabel.name]: noExtraLabel,
    [noExtraParens.name]: noExtraParens,
    [noExtraSemi.name]: noExtraSemi,
    [noFallthrough.name]: noFallthrough,
    [noFloatingDecimal.name]: noFloatingDecimal,
    [noFuncAssign.name]: noFuncAssign,
    [noGlobalAssign.name]: noGlobalAssign,
    [noImplicitCoercion.name]: noImplicitCoercion,
    [noImplicitGlobals.name]: noImplicitGlobals,
    [noImportAssign.name]: noImportAssign,
    [noInlineComments.name]: noInlineComments,
    [noInnerDeclarations.name]: noInnerDeclarations,
    [noInvalidRegexp.name]: noInvalidRegexp,
    [noInvalidThis.name]: noInvalidThis,
    [noIrregularWhitespace.name]: noIrregularWhitespace,
    [noIterator.name]: noIterator,
    [noLabelVar.name]: noLabelVar,
    [noLabels.name]: noLabels,
    [noLoneBlocks.name]: noLoneBlocks,
    [noLonelyIf.name]: noLonelyIf,
    [noLoopFunc.name]: noLoopFunc,
    [noLossOfPrecision.name]: noLossOfPrecision,
    [noMagicNumbers.name]: noMagicNumbers,
    [noMisleadingCharacterClass.name]: noMisleadingCharacterClass,
    [noMixedOperators.name]: noMixedOperators,
    [noMixedRequires.name]: noMixedRequires,
    [noMixedSpacesAndTabs.name]: noMixedSpacesAndTabs,
    [noMultiAssign.name]: noMultiAssign,
    [noMultiSpaces.name]: noMultiSpaces,
    [noMultiStr.name]: noMultiStr,
    [noMultipleEmptyLines.name]: noMultipleEmptyLines,
    [noNativeReassign.name]: noNativeReassign,
    [noNegatedCondition.name]: noNegatedCondition,
    [noNegatedInLhs.name]: noNegatedInLhs,
    [noNestedTernary.name]: noNestedTernary,
    [noNew.name]: noNew,
    [noNewFunc.name]: noNewFunc,
    [noNewNativeNonconstructor.name]: noNewNativeNonconstructor,
    [noNewObject.name]: noNewObject,
    [noNewRequire.name]: noNewRequire,
    [noNewSymbol.name]: noNewSymbol,
    [noNewWrappers.name]: noNewWrappers,
    [noNonoctalDecimalEscape.name]: noNonoctalDecimalEscape,
    [noObjCalls.name]: noObjCalls,
    [noObjectConstructor.name]: noObjectConstructor,
    [noOctal.name]: noOctal,
    [noOctalEscape.name]: noOctalEscape,
    [noParamReassign.name]: noParamReassign,
    [noPathConcat.name]: noPathConcat,
    [noPlusplus.name]: noPlusplus,
    [noProcessEnv.name]: noProcessEnv,
    [noProcessExit.name]: noProcessExit,
    [noPromiseExecutorReturn.name]: noPromiseExecutorReturn,
    [noProto.name]: noProto,
    [noPrototypeBuiltins.name]: noPrototypeBuiltins,
    [noRedeclare.name]: noRedeclare,
    [noRegexSpaces.name]: noRegexSpaces,
    [noRestrictedExports.name]: noRestrictedExports,
    [noRestrictedGlobals.name]: noRestrictedGlobals,
    [noRestrictedImports.name]: noRestrictedImports,
    [noRestrictedModules.name]: noRestrictedModules,
    [noRestrictedProperties.name]: noRestrictedProperties,
    [noReturnAssign.name]: noReturnAssign,
    [noReturnAwait.name]: noReturnAwait,
    [noScriptUrl.name]: noScriptUrl,
    [noSelfAssign.name]: noSelfAssign,
    [noSelfCompare.name]: noSelfCompare,
    [noSequences.name]: noSequences,
    [noSetterReturn.name]: noSetterReturn,
    [noShadowRestrictedNames.name]: noShadowRestrictedNames,
    [noSpacedFunc.name]: noSpacedFunc,
    [noSparseArrays.name]: noSparseArrays,
    [noSync.name]: noSync,
    [noTabs.name]: noTabs,
    [noTemplateCurlyInString.name]: noTemplateCurlyInString,
    [noTernary.name]: noTernary,
    [noThisBeforeSuper.name]: noThisBeforeSuper,
    [noThrowLiteral.name]: noThrowLiteral,
    [noTrailingSpaces.name]: noTrailingSpaces,
    [noUnassignedVars.name]: noUnassignedVars,
    [noUndefInit.name]: noUndefInit,
    [noUndefined.name]: noUndefined,
    [noUnderscoreDangle.name]: noUnderscoreDangle,
    [noUnexpectedMultiline.name]: noUnexpectedMultiline,
    [noUnmodifiedLoopCondition.name]: noUnmodifiedLoopCondition,
    [noUnneededTernary.name]: noUnneededTernary,
    [noUnreachable.name]: noUnreachable,
    [noUnreachableLoop.name]: noUnreachableLoop,
    [noUnsafeFinally.name]: noUnsafeFinally,
    [noUnsafeNegation.name]: noUnsafeNegation,
    [noUnsafeOptionalChaining.name]: noUnsafeOptionalChaining,
    [noUnusedExpressions.name]: noUnusedExpressions,
    [noUnusedLabels.name]: noUnusedLabels,
    [noUnusedPrivateClassMembers.name]: noUnusedPrivateClassMembers,
    [noUseBeforeDefine.name]: noUseBeforeDefine,
    [noUselessAssignment.name]: noUselessAssignment,
    [noUselessBackreference.name]: noUselessBackreference,
    [noUselessCall.name]: noUselessCall,
    [noUselessCatch.name]: noUselessCatch,
    [noUselessComputedKey.name]: noUselessComputedKey,
    [noUselessConcat.name]: noUselessConcat,
    [noUselessConstructor.name]: noUselessConstructor,
    [noUselessEscape.name]: noUselessEscape,
    [noUselessRename.name]: noUselessRename,
    [noVoid.name]: noVoid,
    [noWarningComments.name]: noWarningComments,
    [noWhitespaceBeforeProperty.name]: noWhitespaceBeforeProperty,
    [noWith.name]: noWith,
    [nonblockStatementBodyPosition.name]: nonblockStatementBodyPosition,
    [objectCurlyNewline.name]: objectCurlyNewline,
    [objectCurlySpacing.name]: objectCurlySpacing,
    [objectPropertyNewline.name]: objectPropertyNewline,
    [objectShorthand.name]: objectShorthand,
    [oneVar.name]: oneVar,
    [oneVarDeclarationPerLine.name]: oneVarDeclarationPerLine,
    [operatorAssignment.name]: operatorAssignment,
    [operatorLinebreak.name]: operatorLinebreak,
    [paddedBlocks.name]: paddedBlocks,
    [paddingLineBetweenStatements.name]: paddingLineBetweenStatements,
    [preferArrowCallback.name]: preferArrowCallback,
    [preferDestructuring.name]: preferDestructuring,
    [preferExponentiationOperator.name]: preferExponentiationOperator,
    [preferNamedCaptureGroup.name]: preferNamedCaptureGroup,
    [preferNumericLiterals.name]: preferNumericLiterals,
    [preferObjectHasOwn.name]: preferObjectHasOwn,
    [preferObjectSpread.name]: preferObjectSpread,
    [preferPromiseRejectErrors.name]: preferPromiseRejectErrors,
    [preferReflect.name]: preferReflect,
    [preferRegexLiterals.name]: preferRegexLiterals,
    [preferRestParams.name]: preferRestParams,
    [preferSpread.name]: preferSpread,
    [preserveCaughtError.name]: preserveCaughtError,
    [quoteProps.name]: quoteProps,
    [quotes.name]: quotes,
    [radix.name]: radix,
    [requireAtomicUpdates.name]: requireAtomicUpdates,
    [requireAwait.name]: requireAwait,
    [requireUnicodeRegexp.name]: requireUnicodeRegexp,
    [requireYield.name]: requireYield,
    [restSpreadSpacing.name]: restSpreadSpacing,
    [semi.name]: semi,
    [semiSpacing.name]: semiSpacing,
    [semiStyle.name]: semiStyle,
    [sortImports.name]: sortImports,
    [sortKeys.name]: sortKeys,
    [sortVars.name]: sortVars,
    [spaceBeforeBlocks.name]: spaceBeforeBlocks,
    [spaceBeforeFunctionParen.name]: spaceBeforeFunctionParen,
    [spaceInParens.name]: spaceInParens,
    [spaceInfixOps.name]: spaceInfixOps,
    [spaceUnaryOps.name]: spaceUnaryOps,
    [spacedComment.name]: spacedComment,
    [strict.name]: strict,
    [switchColonSpacing.name]: switchColonSpacing,
    [symbolDescription.name]: symbolDescription,
    [templateCurlySpacing.name]: templateCurlySpacing,
    [templateTagSpacing.name]: templateTagSpacing,
    [unicodeBom.name]: unicodeBom,
    [useIsnan.name]: useIsnan,
    [validTypeof.name]: validTypeof,
    [varsOnTop.name]: varsOnTop,
    [wrapIife.name]: wrapIife,
    [wrapRegex.name]: wrapRegex,
    [yieldStarSpacing.name]: yieldStarSpacing,
    [yoda.name]: yoda,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "ESLint recommended rules — catches common errors and problematic patterns",
      rules: {
        "no-debugger": "error",
        "no-unused-vars": "error",
        "no-undef": "error",
        "no-empty": "error",
        "no-constant-condition": "error",
      },
    },
  },
};
