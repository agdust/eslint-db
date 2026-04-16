import type { PluginData } from "../../types.js";
import { rule as confusingQuantifier } from "./rules/confusing-quantifier/rule.js";
import { rule as controlCharacterEscape } from "./rules/control-character-escape/rule.js";
import { rule as graphemeStringLiteral } from "./rules/grapheme-string-literal/rule.js";
import { rule as hexadecimalEscape } from "./rules/hexadecimal-escape/rule.js";
import { rule as letterCase } from "./rules/letter-case/rule.js";
import { rule as matchAny } from "./rules/match-any/rule.js";
import { rule as negation } from "./rules/negation/rule.js";
import { rule as noContradictionWithAssertion } from "./rules/no-contradiction-with-assertion/rule.js";
import { rule as noControlCharacter } from "./rules/no-control-character/rule.js";
import { rule as noDupeCharactersCharacterClass } from "./rules/no-dupe-characters-character-class/rule.js";
import { rule as noDupeDisjunctions } from "./rules/no-dupe-disjunctions/rule.js";
import { rule as noEmptyAlternative } from "./rules/no-empty-alternative/rule.js";
import { rule as noEmptyCapturingGroup } from "./rules/no-empty-capturing-group/rule.js";
import { rule as noEmptyCharacterClass } from "./rules/no-empty-character-class/rule.js";
import { rule as noEmptyGroup } from "./rules/no-empty-group/rule.js";
import { rule as noEmptyLookaroundsAssertion } from "./rules/no-empty-lookarounds-assertion/rule.js";
import { rule as noEmptyStringLiteral } from "./rules/no-empty-string-literal/rule.js";
import { rule as noEscapeBackspace } from "./rules/no-escape-backspace/rule.js";
import { rule as noExtraLookaroundAssertions } from "./rules/no-extra-lookaround-assertions/rule.js";
import { rule as noInvalidRegexp } from "./rules/no-invalid-regexp/rule.js";
import { rule as noInvisibleCharacter } from "./rules/no-invisible-character/rule.js";
import { rule as noLazyEnds } from "./rules/no-lazy-ends/rule.js";
import { rule as noLegacyFeatures } from "./rules/no-legacy-features/rule.js";
import { rule as noMisleadingCapturingGroup } from "./rules/no-misleading-capturing-group/rule.js";
import { rule as noMisleadingUnicodeCharacter } from "./rules/no-misleading-unicode-character/rule.js";
import { rule as noMissingGFlag } from "./rules/no-missing-g-flag/rule.js";
import { rule as noNonStandardFlag } from "./rules/no-non-standard-flag/rule.js";
import { rule as noObscureRange } from "./rules/no-obscure-range/rule.js";
import { rule as noOctal } from "./rules/no-octal/rule.js";
import { rule as noOptionalAssertion } from "./rules/no-optional-assertion/rule.js";
import { rule as noPotentiallyUselessBackreference } from "./rules/no-potentially-useless-backreference/rule.js";
import { rule as noStandaloneBackslash } from "./rules/no-standalone-backslash/rule.js";
import { rule as noSuperLinearBacktracking } from "./rules/no-super-linear-backtracking/rule.js";
import { rule as noSuperLinearMove } from "./rules/no-super-linear-move/rule.js";
import { rule as noTriviallyNestedAssertion } from "./rules/no-trivially-nested-assertion/rule.js";
import { rule as noTriviallyNestedQuantifier } from "./rules/no-trivially-nested-quantifier/rule.js";
import { rule as noUnusedCapturingGroup } from "./rules/no-unused-capturing-group/rule.js";
import { rule as noUselessAssertions } from "./rules/no-useless-assertions/rule.js";
import { rule as noUselessBackreference } from "./rules/no-useless-backreference/rule.js";
import { rule as noUselessCharacterClass } from "./rules/no-useless-character-class/rule.js";
import { rule as noUselessDollarReplacements } from "./rules/no-useless-dollar-replacements/rule.js";
import { rule as noUselessEscape } from "./rules/no-useless-escape/rule.js";
import { rule as noUselessFlag } from "./rules/no-useless-flag/rule.js";
import { rule as noUselessLazy } from "./rules/no-useless-lazy/rule.js";
import { rule as noUselessNonCapturingGroup } from "./rules/no-useless-non-capturing-group/rule.js";
import { rule as noUselessQuantifier } from "./rules/no-useless-quantifier/rule.js";
import { rule as noUselessRange } from "./rules/no-useless-range/rule.js";
import { rule as noUselessSetOperand } from "./rules/no-useless-set-operand/rule.js";
import { rule as noUselessStringLiteral } from "./rules/no-useless-string-literal/rule.js";
import { rule as noUselessTwoNumsQuantifier } from "./rules/no-useless-two-nums-quantifier/rule.js";
import { rule as noZeroQuantifier } from "./rules/no-zero-quantifier/rule.js";
import { rule as optimalLookaroundQuantifier } from "./rules/optimal-lookaround-quantifier/rule.js";
import { rule as optimalQuantifierConcatenation } from "./rules/optimal-quantifier-concatenation/rule.js";
import { rule as preferCharacterClass } from "./rules/prefer-character-class/rule.js";
import { rule as preferD } from "./rules/prefer-d/rule.js";
import { rule as preferEscapeReplacementDollarChar } from "./rules/prefer-escape-replacement-dollar-char/rule.js";
import { rule as preferLookaround } from "./rules/prefer-lookaround/rule.js";
import { rule as preferNamedBackreference } from "./rules/prefer-named-backreference/rule.js";
import { rule as preferNamedCaptureGroup } from "./rules/prefer-named-capture-group/rule.js";
import { rule as preferNamedReplacement } from "./rules/prefer-named-replacement/rule.js";
import { rule as preferPlusQuantifier } from "./rules/prefer-plus-quantifier/rule.js";
import { rule as preferPredefinedAssertion } from "./rules/prefer-predefined-assertion/rule.js";
import { rule as preferQuantifier } from "./rules/prefer-quantifier/rule.js";
import { rule as preferQuestionQuantifier } from "./rules/prefer-question-quantifier/rule.js";
import { rule as preferRange } from "./rules/prefer-range/rule.js";
import { rule as preferRegexpExec } from "./rules/prefer-regexp-exec/rule.js";
import { rule as preferRegexpTest } from "./rules/prefer-regexp-test/rule.js";
import { rule as preferResultArrayGroups } from "./rules/prefer-result-array-groups/rule.js";
import { rule as preferSetOperation } from "./rules/prefer-set-operation/rule.js";
import { rule as preferStarQuantifier } from "./rules/prefer-star-quantifier/rule.js";
import { rule as preferUnicodeCodepointEscapes } from "./rules/prefer-unicode-codepoint-escapes/rule.js";
import { rule as preferW } from "./rules/prefer-w/rule.js";
import { rule as requireUnicodeRegexp } from "./rules/require-unicode-regexp/rule.js";
import { rule as requireUnicodeSetsRegexp } from "./rules/require-unicode-sets-regexp/rule.js";
import { rule as simplifySetOperations } from "./rules/simplify-set-operations/rule.js";
import { rule as sortAlternatives } from "./rules/sort-alternatives/rule.js";
import { rule as sortCharacterClassElements } from "./rules/sort-character-class-elements/rule.js";
import { rule as sortFlags } from "./rules/sort-flags/rule.js";
import { rule as strict } from "./rules/strict/rule.js";
import { rule as unicodeEscape } from "./rules/unicode-escape/rule.js";
import { rule as unicodeProperty } from "./rules/unicode-property/rule.js";
import { rule as useIgnoreCase } from "./rules/use-ignore-case/rule.js";

export const regexp: PluginData = {
  name: "regexp",
  packageName: "eslint-plugin-regexp",
  description: "ESLint plugin for finding RegExp mistakes and style guide violations",
  url: "https://github.com/ota-meshi/eslint-plugin-regexp",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-regexp",
  verifiedVersion: "3.1.0",
  rules: {
    [confusingQuantifier.name]: confusingQuantifier,
    [controlCharacterEscape.name]: controlCharacterEscape,
    [graphemeStringLiteral.name]: graphemeStringLiteral,
    [hexadecimalEscape.name]: hexadecimalEscape,
    [letterCase.name]: letterCase,
    [matchAny.name]: matchAny,
    [negation.name]: negation,
    [noContradictionWithAssertion.name]: noContradictionWithAssertion,
    [noControlCharacter.name]: noControlCharacter,
    [noDupeCharactersCharacterClass.name]: noDupeCharactersCharacterClass,
    [noDupeDisjunctions.name]: noDupeDisjunctions,
    [noEmptyAlternative.name]: noEmptyAlternative,
    [noEmptyCapturingGroup.name]: noEmptyCapturingGroup,
    [noEmptyCharacterClass.name]: noEmptyCharacterClass,
    [noEmptyGroup.name]: noEmptyGroup,
    [noEmptyLookaroundsAssertion.name]: noEmptyLookaroundsAssertion,
    [noEmptyStringLiteral.name]: noEmptyStringLiteral,
    [noEscapeBackspace.name]: noEscapeBackspace,
    [noExtraLookaroundAssertions.name]: noExtraLookaroundAssertions,
    [noInvalidRegexp.name]: noInvalidRegexp,
    [noInvisibleCharacter.name]: noInvisibleCharacter,
    [noLazyEnds.name]: noLazyEnds,
    [noLegacyFeatures.name]: noLegacyFeatures,
    [noMisleadingCapturingGroup.name]: noMisleadingCapturingGroup,
    [noMisleadingUnicodeCharacter.name]: noMisleadingUnicodeCharacter,
    [noMissingGFlag.name]: noMissingGFlag,
    [noNonStandardFlag.name]: noNonStandardFlag,
    [noObscureRange.name]: noObscureRange,
    [noOctal.name]: noOctal,
    [noOptionalAssertion.name]: noOptionalAssertion,
    [noPotentiallyUselessBackreference.name]: noPotentiallyUselessBackreference,
    [noStandaloneBackslash.name]: noStandaloneBackslash,
    [noSuperLinearBacktracking.name]: noSuperLinearBacktracking,
    [noSuperLinearMove.name]: noSuperLinearMove,
    [noTriviallyNestedAssertion.name]: noTriviallyNestedAssertion,
    [noTriviallyNestedQuantifier.name]: noTriviallyNestedQuantifier,
    [noUnusedCapturingGroup.name]: noUnusedCapturingGroup,
    [noUselessAssertions.name]: noUselessAssertions,
    [noUselessBackreference.name]: noUselessBackreference,
    [noUselessCharacterClass.name]: noUselessCharacterClass,
    [noUselessDollarReplacements.name]: noUselessDollarReplacements,
    [noUselessEscape.name]: noUselessEscape,
    [noUselessFlag.name]: noUselessFlag,
    [noUselessLazy.name]: noUselessLazy,
    [noUselessNonCapturingGroup.name]: noUselessNonCapturingGroup,
    [noUselessQuantifier.name]: noUselessQuantifier,
    [noUselessRange.name]: noUselessRange,
    [noUselessSetOperand.name]: noUselessSetOperand,
    [noUselessStringLiteral.name]: noUselessStringLiteral,
    [noUselessTwoNumsQuantifier.name]: noUselessTwoNumsQuantifier,
    [noZeroQuantifier.name]: noZeroQuantifier,
    [optimalLookaroundQuantifier.name]: optimalLookaroundQuantifier,
    [optimalQuantifierConcatenation.name]: optimalQuantifierConcatenation,
    [preferCharacterClass.name]: preferCharacterClass,
    [preferD.name]: preferD,
    [preferEscapeReplacementDollarChar.name]: preferEscapeReplacementDollarChar,
    [preferLookaround.name]: preferLookaround,
    [preferNamedBackreference.name]: preferNamedBackreference,
    [preferNamedCaptureGroup.name]: preferNamedCaptureGroup,
    [preferNamedReplacement.name]: preferNamedReplacement,
    [preferPlusQuantifier.name]: preferPlusQuantifier,
    [preferPredefinedAssertion.name]: preferPredefinedAssertion,
    [preferQuantifier.name]: preferQuantifier,
    [preferQuestionQuantifier.name]: preferQuestionQuantifier,
    [preferRange.name]: preferRange,
    [preferRegexpExec.name]: preferRegexpExec,
    [preferRegexpTest.name]: preferRegexpTest,
    [preferResultArrayGroups.name]: preferResultArrayGroups,
    [preferSetOperation.name]: preferSetOperation,
    [preferStarQuantifier.name]: preferStarQuantifier,
    [preferUnicodeCodepointEscapes.name]: preferUnicodeCodepointEscapes,
    [preferW.name]: preferW,
    [requireUnicodeRegexp.name]: requireUnicodeRegexp,
    [requireUnicodeSetsRegexp.name]: requireUnicodeSetsRegexp,
    [simplifySetOperations.name]: simplifySetOperations,
    [sortAlternatives.name]: sortAlternatives,
    [sortCharacterClassElements.name]: sortCharacterClassElements,
    [sortFlags.name]: sortFlags,
    [strict.name]: strict,
    [unicodeEscape.name]: unicodeEscape,
    [unicodeProperty.name]: unicodeProperty,
    [useIgnoreCase.name]: useIgnoreCase,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended RegExp rules — catches common regex mistakes",
      rules: {},
    },
  },
};
