import type { PluginData } from "../../types.js";
import { rule as callbackReturn } from "./rules/callback-return/rule.js";
import { rule as exportsStyle } from "./rules/exports-style/rule.js";
import { rule as fileExtensionInImport } from "./rules/file-extension-in-import/rule.js";
import { rule as globalRequire } from "./rules/global-require/rule.js";
import { rule as handleCallbackErr } from "./rules/handle-callback-err/rule.js";
import { rule as hashbang } from "./rules/hashbang/rule.js";
import { rule as noCallbackLiteral } from "./rules/no-callback-literal/rule.js";
import { rule as noDeprecatedApi } from "./rules/no-deprecated-api/rule.js";
import { rule as noExportsAssign } from "./rules/no-exports-assign/rule.js";
import { rule as noExtraneousImport } from "./rules/no-extraneous-import/rule.js";
import { rule as noExtraneousRequire } from "./rules/no-extraneous-require/rule.js";
import { rule as noHideCoreModules } from "./rules/no-hide-core-modules/rule.js";
import { rule as noMissingImport } from "./rules/no-missing-import/rule.js";
import { rule as noMissingRequire } from "./rules/no-missing-require/rule.js";
import { rule as noMixedRequires } from "./rules/no-mixed-requires/rule.js";
import { rule as noNewRequire } from "./rules/no-new-require/rule.js";
import { rule as noPathConcat } from "./rules/no-path-concat/rule.js";
import { rule as noProcessEnv } from "./rules/no-process-env/rule.js";
import { rule as noProcessExit } from "./rules/no-process-exit/rule.js";
import { rule as noRestrictedImport } from "./rules/no-restricted-import/rule.js";
import { rule as noRestrictedRequire } from "./rules/no-restricted-require/rule.js";
import { rule as noSync } from "./rules/no-sync/rule.js";
import { rule as noTopLevelAwait } from "./rules/no-top-level-await/rule.js";
import { rule as noUnpublishedBin } from "./rules/no-unpublished-bin/rule.js";
import { rule as noUnpublishedImport } from "./rules/no-unpublished-import/rule.js";
import { rule as noUnpublishedRequire } from "./rules/no-unpublished-require/rule.js";
import { rule as noUnsupportedFeaturesEsBuiltins } from "./rules/no-unsupported-features/es-builtins/rule.js";
import { rule as noUnsupportedFeaturesEsSyntax } from "./rules/no-unsupported-features/es-syntax/rule.js";
import { rule as noUnsupportedFeaturesNodeBuiltins } from "./rules/no-unsupported-features/node-builtins/rule.js";
import { rule as preferGlobalBuffer } from "./rules/prefer-global/buffer/rule.js";
import { rule as preferGlobalConsole } from "./rules/prefer-global/console/rule.js";
import { rule as preferGlobalCrypto } from "./rules/prefer-global/crypto/rule.js";
import { rule as preferGlobalProcess } from "./rules/prefer-global/process/rule.js";
import { rule as preferGlobalTextDecoder } from "./rules/prefer-global/text-decoder/rule.js";
import { rule as preferGlobalTextEncoder } from "./rules/prefer-global/text-encoder/rule.js";
import { rule as preferGlobalTimers } from "./rules/prefer-global/timers/rule.js";
import { rule as preferGlobalUrl } from "./rules/prefer-global/url/rule.js";
import { rule as preferGlobalUrlSearchParams } from "./rules/prefer-global/url-search-params/rule.js";
import { rule as preferNodeProtocol } from "./rules/prefer-node-protocol/rule.js";
import { rule as preferPromisesDns } from "./rules/prefer-promises/dns/rule.js";
import { rule as preferPromisesFs } from "./rules/prefer-promises/fs/rule.js";
import { rule as processExitAsThrow } from "./rules/process-exit-as-throw/rule.js";
import { rule as shebang } from "./rules/shebang/rule.js";

export const n: PluginData = {
  name: "n",
  packageName: "eslint-plugin-n",
  description: "Additional ESLint rules for Node.js",
  url: "https://github.com/eslint-community/eslint-plugin-n",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-n",
  verifiedVersion: "17.24.0",
  rules: {
    [callbackReturn.name]: callbackReturn,
    [exportsStyle.name]: exportsStyle,
    [fileExtensionInImport.name]: fileExtensionInImport,
    [globalRequire.name]: globalRequire,
    [handleCallbackErr.name]: handleCallbackErr,
    [hashbang.name]: hashbang,
    [noCallbackLiteral.name]: noCallbackLiteral,
    [noDeprecatedApi.name]: noDeprecatedApi,
    [noExportsAssign.name]: noExportsAssign,
    [noExtraneousImport.name]: noExtraneousImport,
    [noExtraneousRequire.name]: noExtraneousRequire,
    [noHideCoreModules.name]: noHideCoreModules,
    [noMissingImport.name]: noMissingImport,
    [noMissingRequire.name]: noMissingRequire,
    [noMixedRequires.name]: noMixedRequires,
    [noNewRequire.name]: noNewRequire,
    [noPathConcat.name]: noPathConcat,
    [noProcessEnv.name]: noProcessEnv,
    [noProcessExit.name]: noProcessExit,
    [noRestrictedImport.name]: noRestrictedImport,
    [noRestrictedRequire.name]: noRestrictedRequire,
    [noSync.name]: noSync,
    [noTopLevelAwait.name]: noTopLevelAwait,
    [noUnpublishedBin.name]: noUnpublishedBin,
    [noUnpublishedImport.name]: noUnpublishedImport,
    [noUnpublishedRequire.name]: noUnpublishedRequire,
    [noUnsupportedFeaturesEsBuiltins.name]: noUnsupportedFeaturesEsBuiltins,
    [noUnsupportedFeaturesEsSyntax.name]: noUnsupportedFeaturesEsSyntax,
    [noUnsupportedFeaturesNodeBuiltins.name]: noUnsupportedFeaturesNodeBuiltins,
    [preferGlobalBuffer.name]: preferGlobalBuffer,
    [preferGlobalConsole.name]: preferGlobalConsole,
    [preferGlobalCrypto.name]: preferGlobalCrypto,
    [preferGlobalProcess.name]: preferGlobalProcess,
    [preferGlobalTextDecoder.name]: preferGlobalTextDecoder,
    [preferGlobalTextEncoder.name]: preferGlobalTextEncoder,
    [preferGlobalTimers.name]: preferGlobalTimers,
    [preferGlobalUrl.name]: preferGlobalUrl,
    [preferGlobalUrlSearchParams.name]: preferGlobalUrlSearchParams,
    [preferNodeProtocol.name]: preferNodeProtocol,
    [preferPromisesDns.name]: preferPromisesDns,
    [preferPromisesFs.name]: preferPromisesFs,
    [processExitAsThrow.name]: processExitAsThrow,
    [shebang.name]: shebang,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended Node.js rules — catches common Node.js issues and best practices",
      rules: {},
    },
  },
};
