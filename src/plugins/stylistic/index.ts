import type { PluginData } from "../../types.js";
import { rule as arrayBracketNewline } from "./rules/array-bracket-newline/rule.js";
import { rule as arrayBracketSpacing } from "./rules/array-bracket-spacing/rule.js";
import { rule as arrayElementNewline } from "./rules/array-element-newline/rule.js";
import { rule as arrowParens } from "./rules/arrow-parens/rule.js";
import { rule as arrowSpacing } from "./rules/arrow-spacing/rule.js";
import { rule as blockSpacing } from "./rules/block-spacing/rule.js";
import { rule as braceStyle } from "./rules/brace-style/rule.js";
import { rule as commaDangle } from "./rules/comma-dangle/rule.js";
import { rule as commaSpacing } from "./rules/comma-spacing/rule.js";
import { rule as commaStyle } from "./rules/comma-style/rule.js";
import { rule as computedPropertySpacing } from "./rules/computed-property-spacing/rule.js";
import { rule as curlyNewline } from "./rules/curly-newline/rule.js";
import { rule as dotLocation } from "./rules/dot-location/rule.js";
import { rule as eolLast } from "./rules/eol-last/rule.js";
import { rule as expJsxPropsStyle } from "./rules/exp-jsx-props-style/rule.js";
import { rule as expListStyle } from "./rules/exp-list-style/rule.js";
import { rule as functionCallArgumentNewline } from "./rules/function-call-argument-newline/rule.js";
import { rule as functionCallSpacing } from "./rules/function-call-spacing/rule.js";
import { rule as functionParenNewline } from "./rules/function-paren-newline/rule.js";
import { rule as generatorStarSpacing } from "./rules/generator-star-spacing/rule.js";
import { rule as implicitArrowLinebreak } from "./rules/implicit-arrow-linebreak/rule.js";
import { rule as indent } from "./rules/indent/rule.js";
import { rule as indentBinaryOps } from "./rules/indent-binary-ops/rule.js";
import { rule as jsxChildElementSpacing } from "./rules/jsx-child-element-spacing/rule.js";
import { rule as jsxClosingBracketLocation } from "./rules/jsx-closing-bracket-location/rule.js";
import { rule as jsxClosingTagLocation } from "./rules/jsx-closing-tag-location/rule.js";
import { rule as jsxCurlyBracePresence } from "./rules/jsx-curly-brace-presence/rule.js";
import { rule as jsxCurlyNewline } from "./rules/jsx-curly-newline/rule.js";
import { rule as jsxCurlySpacing } from "./rules/jsx-curly-spacing/rule.js";
import { rule as jsxEqualsSpacing } from "./rules/jsx-equals-spacing/rule.js";
import { rule as jsxFirstPropNewLine } from "./rules/jsx-first-prop-new-line/rule.js";
import { rule as jsxFunctionCallNewline } from "./rules/jsx-function-call-newline/rule.js";
import { rule as jsxIndent } from "./rules/jsx-indent/rule.js";
import { rule as jsxIndentProps } from "./rules/jsx-indent-props/rule.js";
import { rule as jsxMaxPropsPerLine } from "./rules/jsx-max-props-per-line/rule.js";
import { rule as jsxNewline } from "./rules/jsx-newline/rule.js";
import { rule as jsxOneExpressionPerLine } from "./rules/jsx-one-expression-per-line/rule.js";
import { rule as jsxPascalCase } from "./rules/jsx-pascal-case/rule.js";
import { rule as jsxPropsNoMultiSpaces } from "./rules/jsx-props-no-multi-spaces/rule.js";
import { rule as jsxQuotes } from "./rules/jsx-quotes/rule.js";
import { rule as jsxSelfClosingComp } from "./rules/jsx-self-closing-comp/rule.js";
import { rule as jsxSortProps } from "./rules/jsx-sort-props/rule.js";
import { rule as jsxTagSpacing } from "./rules/jsx-tag-spacing/rule.js";
import { rule as jsxWrapMultilines } from "./rules/jsx-wrap-multilines/rule.js";
import { rule as keySpacing } from "./rules/key-spacing/rule.js";
import { rule as keywordSpacing } from "./rules/keyword-spacing/rule.js";
import { rule as lineCommentPosition } from "./rules/line-comment-position/rule.js";
import { rule as linebreakStyle } from "./rules/linebreak-style/rule.js";
import { rule as linesAroundComment } from "./rules/lines-around-comment/rule.js";
import { rule as linesBetweenClassMembers } from "./rules/lines-between-class-members/rule.js";
import { rule as maxLen } from "./rules/max-len/rule.js";
import { rule as maxStatementsPerLine } from "./rules/max-statements-per-line/rule.js";
import { rule as memberDelimiterStyle } from "./rules/member-delimiter-style/rule.js";
import { rule as multilineCommentStyle } from "./rules/multiline-comment-style/rule.js";
import { rule as multilineTernary } from "./rules/multiline-ternary/rule.js";
import { rule as newParens } from "./rules/new-parens/rule.js";
import { rule as newlinePerChainedCall } from "./rules/newline-per-chained-call/rule.js";
import { rule as noConfusingArrow } from "./rules/no-confusing-arrow/rule.js";
import { rule as noExtraParens } from "./rules/no-extra-parens/rule.js";
import { rule as noExtraSemi } from "./rules/no-extra-semi/rule.js";
import { rule as noFloatingDecimal } from "./rules/no-floating-decimal/rule.js";
import { rule as noMixedOperators } from "./rules/no-mixed-operators/rule.js";
import { rule as noMixedSpacesAndTabs } from "./rules/no-mixed-spaces-and-tabs/rule.js";
import { rule as noMultiSpaces } from "./rules/no-multi-spaces/rule.js";
import { rule as noMultipleEmptyLines } from "./rules/no-multiple-empty-lines/rule.js";
import { rule as noTabs } from "./rules/no-tabs/rule.js";
import { rule as noTrailingSpaces } from "./rules/no-trailing-spaces/rule.js";
import { rule as noWhitespaceBeforeProperty } from "./rules/no-whitespace-before-property/rule.js";
import { rule as nonblockStatementBodyPosition } from "./rules/nonblock-statement-body-position/rule.js";
import { rule as objectCurlyNewline } from "./rules/object-curly-newline/rule.js";
import { rule as objectCurlySpacing } from "./rules/object-curly-spacing/rule.js";
import { rule as objectPropertyNewline } from "./rules/object-property-newline/rule.js";
import { rule as oneVarDeclarationPerLine } from "./rules/one-var-declaration-per-line/rule.js";
import { rule as operatorLinebreak } from "./rules/operator-linebreak/rule.js";
import { rule as paddedBlocks } from "./rules/padded-blocks/rule.js";
import { rule as paddingLineBetweenStatements } from "./rules/padding-line-between-statements/rule.js";
import { rule as quoteProps } from "./rules/quote-props/rule.js";
import { rule as quotes } from "./rules/quotes/rule.js";
import { rule as restSpreadSpacing } from "./rules/rest-spread-spacing/rule.js";
import { rule as semi } from "./rules/semi/rule.js";
import { rule as semiSpacing } from "./rules/semi-spacing/rule.js";
import { rule as semiStyle } from "./rules/semi-style/rule.js";
import { rule as spaceBeforeBlocks } from "./rules/space-before-blocks/rule.js";
import { rule as spaceBeforeFunctionParen } from "./rules/space-before-function-paren/rule.js";
import { rule as spaceInParens } from "./rules/space-in-parens/rule.js";
import { rule as spaceInfixOps } from "./rules/space-infix-ops/rule.js";
import { rule as spaceUnaryOps } from "./rules/space-unary-ops/rule.js";
import { rule as spacedComment } from "./rules/spaced-comment/rule.js";
import { rule as switchColonSpacing } from "./rules/switch-colon-spacing/rule.js";
import { rule as templateCurlySpacing } from "./rules/template-curly-spacing/rule.js";
import { rule as templateTagSpacing } from "./rules/template-tag-spacing/rule.js";
import { rule as typeAnnotationSpacing } from "./rules/type-annotation-spacing/rule.js";
import { rule as typeGenericSpacing } from "./rules/type-generic-spacing/rule.js";
import { rule as typeNamedTupleSpacing } from "./rules/type-named-tuple-spacing/rule.js";
import { rule as wrapIife } from "./rules/wrap-iife/rule.js";
import { rule as wrapRegex } from "./rules/wrap-regex/rule.js";
import { rule as yieldStarSpacing } from "./rules/yield-star-spacing/rule.js";

export const stylistic: PluginData = {
  name: "stylistic",
  packageName: "@stylistic/eslint-plugin",
  description: "Stylistic rules for ESLint — formatting and code style",
  url: "https://github.com/eslint-stylistic/eslint-stylistic",
  npmUrl: "https://www.npmjs.com/package/@stylistic/eslint-plugin",
  verifiedVersion: "5.10.0",
  rules: {
    [arrayBracketNewline.name]: arrayBracketNewline,
    [arrayBracketSpacing.name]: arrayBracketSpacing,
    [arrayElementNewline.name]: arrayElementNewline,
    [arrowParens.name]: arrowParens,
    [arrowSpacing.name]: arrowSpacing,
    [blockSpacing.name]: blockSpacing,
    [braceStyle.name]: braceStyle,
    [commaDangle.name]: commaDangle,
    [commaSpacing.name]: commaSpacing,
    [commaStyle.name]: commaStyle,
    [computedPropertySpacing.name]: computedPropertySpacing,
    [curlyNewline.name]: curlyNewline,
    [dotLocation.name]: dotLocation,
    [eolLast.name]: eolLast,
    [expJsxPropsStyle.name]: expJsxPropsStyle,
    [expListStyle.name]: expListStyle,
    [functionCallArgumentNewline.name]: functionCallArgumentNewline,
    [functionCallSpacing.name]: functionCallSpacing,
    [functionParenNewline.name]: functionParenNewline,
    [generatorStarSpacing.name]: generatorStarSpacing,
    [implicitArrowLinebreak.name]: implicitArrowLinebreak,
    [indent.name]: indent,
    [indentBinaryOps.name]: indentBinaryOps,
    [jsxChildElementSpacing.name]: jsxChildElementSpacing,
    [jsxClosingBracketLocation.name]: jsxClosingBracketLocation,
    [jsxClosingTagLocation.name]: jsxClosingTagLocation,
    [jsxCurlyBracePresence.name]: jsxCurlyBracePresence,
    [jsxCurlyNewline.name]: jsxCurlyNewline,
    [jsxCurlySpacing.name]: jsxCurlySpacing,
    [jsxEqualsSpacing.name]: jsxEqualsSpacing,
    [jsxFirstPropNewLine.name]: jsxFirstPropNewLine,
    [jsxFunctionCallNewline.name]: jsxFunctionCallNewline,
    [jsxIndent.name]: jsxIndent,
    [jsxIndentProps.name]: jsxIndentProps,
    [jsxMaxPropsPerLine.name]: jsxMaxPropsPerLine,
    [jsxNewline.name]: jsxNewline,
    [jsxOneExpressionPerLine.name]: jsxOneExpressionPerLine,
    [jsxPascalCase.name]: jsxPascalCase,
    [jsxPropsNoMultiSpaces.name]: jsxPropsNoMultiSpaces,
    [jsxQuotes.name]: jsxQuotes,
    [jsxSelfClosingComp.name]: jsxSelfClosingComp,
    [jsxSortProps.name]: jsxSortProps,
    [jsxTagSpacing.name]: jsxTagSpacing,
    [jsxWrapMultilines.name]: jsxWrapMultilines,
    [keySpacing.name]: keySpacing,
    [keywordSpacing.name]: keywordSpacing,
    [lineCommentPosition.name]: lineCommentPosition,
    [linebreakStyle.name]: linebreakStyle,
    [linesAroundComment.name]: linesAroundComment,
    [linesBetweenClassMembers.name]: linesBetweenClassMembers,
    [maxLen.name]: maxLen,
    [maxStatementsPerLine.name]: maxStatementsPerLine,
    [memberDelimiterStyle.name]: memberDelimiterStyle,
    [multilineCommentStyle.name]: multilineCommentStyle,
    [multilineTernary.name]: multilineTernary,
    [newParens.name]: newParens,
    [newlinePerChainedCall.name]: newlinePerChainedCall,
    [noConfusingArrow.name]: noConfusingArrow,
    [noExtraParens.name]: noExtraParens,
    [noExtraSemi.name]: noExtraSemi,
    [noFloatingDecimal.name]: noFloatingDecimal,
    [noMixedOperators.name]: noMixedOperators,
    [noMixedSpacesAndTabs.name]: noMixedSpacesAndTabs,
    [noMultiSpaces.name]: noMultiSpaces,
    [noMultipleEmptyLines.name]: noMultipleEmptyLines,
    [noTabs.name]: noTabs,
    [noTrailingSpaces.name]: noTrailingSpaces,
    [noWhitespaceBeforeProperty.name]: noWhitespaceBeforeProperty,
    [nonblockStatementBodyPosition.name]: nonblockStatementBodyPosition,
    [objectCurlyNewline.name]: objectCurlyNewline,
    [objectCurlySpacing.name]: objectCurlySpacing,
    [objectPropertyNewline.name]: objectPropertyNewline,
    [oneVarDeclarationPerLine.name]: oneVarDeclarationPerLine,
    [operatorLinebreak.name]: operatorLinebreak,
    [paddedBlocks.name]: paddedBlocks,
    [paddingLineBetweenStatements.name]: paddingLineBetweenStatements,
    [quoteProps.name]: quoteProps,
    [quotes.name]: quotes,
    [restSpreadSpacing.name]: restSpreadSpacing,
    [semi.name]: semi,
    [semiSpacing.name]: semiSpacing,
    [semiStyle.name]: semiStyle,
    [spaceBeforeBlocks.name]: spaceBeforeBlocks,
    [spaceBeforeFunctionParen.name]: spaceBeforeFunctionParen,
    [spaceInParens.name]: spaceInParens,
    [spaceInfixOps.name]: spaceInfixOps,
    [spaceUnaryOps.name]: spaceUnaryOps,
    [spacedComment.name]: spacedComment,
    [switchColonSpacing.name]: switchColonSpacing,
    [templateCurlySpacing.name]: templateCurlySpacing,
    [templateTagSpacing.name]: templateTagSpacing,
    [typeAnnotationSpacing.name]: typeAnnotationSpacing,
    [typeGenericSpacing.name]: typeGenericSpacing,
    [typeNamedTupleSpacing.name]: typeNamedTupleSpacing,
    [wrapIife.name]: wrapIife,
    [wrapRegex.name]: wrapRegex,
    [yieldStarSpacing.name]: yieldStarSpacing,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended stylistic rules — consistent code formatting",
      rules: {},
    },
  },
};
