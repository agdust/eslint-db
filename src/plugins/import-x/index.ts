import type { PluginData } from "../../types.js";
import { rule as consistentTypeSpecifierStyle } from "./rules/consistent-type-specifier-style/rule.js";
import { rule as default_ } from "./rules/default/rule.js";
import { rule as dynamicImportChunkname } from "./rules/dynamic-import-chunkname/rule.js";
import { rule as export_ } from "./rules/export/rule.js";
import { rule as exportsLast } from "./rules/exports-last/rule.js";
import { rule as extensions } from "./rules/extensions/rule.js";
import { rule as first } from "./rules/first/rule.js";
import { rule as groupExports } from "./rules/group-exports/rule.js";
import { rule as importsFirst } from "./rules/imports-first/rule.js";
import { rule as maxDependencies } from "./rules/max-dependencies/rule.js";
import { rule as named } from "./rules/named/rule.js";
import { rule as namespace } from "./rules/namespace/rule.js";
import { rule as newlineAfterImport } from "./rules/newline-after-import/rule.js";
import { rule as noAbsolutePath } from "./rules/no-absolute-path/rule.js";
import { rule as noAmd } from "./rules/no-amd/rule.js";
import { rule as noAnonymousDefaultExport } from "./rules/no-anonymous-default-export/rule.js";
import { rule as noCommonjs } from "./rules/no-commonjs/rule.js";
import { rule as noCycle } from "./rules/no-cycle/rule.js";
import { rule as noDefaultExport } from "./rules/no-default-export/rule.js";
import { rule as noDeprecated } from "./rules/no-deprecated/rule.js";
import { rule as noDuplicates } from "./rules/no-duplicates/rule.js";
import { rule as noDynamicRequire } from "./rules/no-dynamic-require/rule.js";
import { rule as noEmptyNamedBlocks } from "./rules/no-empty-named-blocks/rule.js";
import { rule as noExtraneousDependencies } from "./rules/no-extraneous-dependencies/rule.js";
import { rule as noImportModuleExports } from "./rules/no-import-module-exports/rule.js";
import { rule as noInternalModules } from "./rules/no-internal-modules/rule.js";
import { rule as noMutableExports } from "./rules/no-mutable-exports/rule.js";
import { rule as noNamedAsDefault } from "./rules/no-named-as-default/rule.js";
import { rule as noNamedAsDefaultMember } from "./rules/no-named-as-default-member/rule.js";
import { rule as noNamedDefault } from "./rules/no-named-default/rule.js";
import { rule as noNamedExport } from "./rules/no-named-export/rule.js";
import { rule as noNamespace } from "./rules/no-namespace/rule.js";
import { rule as noNodejsModules } from "./rules/no-nodejs-modules/rule.js";
import { rule as noRelativePackages } from "./rules/no-relative-packages/rule.js";
import { rule as noRelativeParentImports } from "./rules/no-relative-parent-imports/rule.js";
import { rule as noRenameDefault } from "./rules/no-rename-default/rule.js";
import { rule as noRestrictedPaths } from "./rules/no-restricted-paths/rule.js";
import { rule as noSelfImport } from "./rules/no-self-import/rule.js";
import { rule as noUnassignedImport } from "./rules/no-unassigned-import/rule.js";
import { rule as noUnresolved } from "./rules/no-unresolved/rule.js";
import { rule as noUnusedModules } from "./rules/no-unused-modules/rule.js";
import { rule as noUselessPathSegments } from "./rules/no-useless-path-segments/rule.js";
import { rule as noWebpackLoaderSyntax } from "./rules/no-webpack-loader-syntax/rule.js";
import { rule as order } from "./rules/order/rule.js";
import { rule as preferDefaultExport } from "./rules/prefer-default-export/rule.js";
import { rule as preferNamespaceImport } from "./rules/prefer-namespace-import/rule.js";
import { rule as unambiguous } from "./rules/unambiguous/rule.js";

export const importX: PluginData = {
  name: "import-x",
  packageName: "eslint-plugin-import-x",
  description:
    "ESLint plugin to validate proper imports — a maintained fork of eslint-plugin-import",
  url: "https://github.com/un-ts/eslint-plugin-import-x",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-import-x",
  verifiedVersion: "4.16.2",
  rules: {
    [consistentTypeSpecifierStyle.name]: consistentTypeSpecifierStyle,
    [default_.name]: default_,
    [dynamicImportChunkname.name]: dynamicImportChunkname,
    [export_.name]: export_,
    [exportsLast.name]: exportsLast,
    [extensions.name]: extensions,
    [first.name]: first,
    [groupExports.name]: groupExports,
    [importsFirst.name]: importsFirst,
    [maxDependencies.name]: maxDependencies,
    [named.name]: named,
    [namespace.name]: namespace,
    [newlineAfterImport.name]: newlineAfterImport,
    [noAbsolutePath.name]: noAbsolutePath,
    [noAmd.name]: noAmd,
    [noAnonymousDefaultExport.name]: noAnonymousDefaultExport,
    [noCommonjs.name]: noCommonjs,
    [noCycle.name]: noCycle,
    [noDefaultExport.name]: noDefaultExport,
    [noDeprecated.name]: noDeprecated,
    [noDuplicates.name]: noDuplicates,
    [noDynamicRequire.name]: noDynamicRequire,
    [noEmptyNamedBlocks.name]: noEmptyNamedBlocks,
    [noExtraneousDependencies.name]: noExtraneousDependencies,
    [noImportModuleExports.name]: noImportModuleExports,
    [noInternalModules.name]: noInternalModules,
    [noMutableExports.name]: noMutableExports,
    [noNamedAsDefault.name]: noNamedAsDefault,
    [noNamedAsDefaultMember.name]: noNamedAsDefaultMember,
    [noNamedDefault.name]: noNamedDefault,
    [noNamedExport.name]: noNamedExport,
    [noNamespace.name]: noNamespace,
    [noNodejsModules.name]: noNodejsModules,
    [noRelativePackages.name]: noRelativePackages,
    [noRelativeParentImports.name]: noRelativeParentImports,
    [noRenameDefault.name]: noRenameDefault,
    [noRestrictedPaths.name]: noRestrictedPaths,
    [noSelfImport.name]: noSelfImport,
    [noUnassignedImport.name]: noUnassignedImport,
    [noUnresolved.name]: noUnresolved,
    [noUnusedModules.name]: noUnusedModules,
    [noUselessPathSegments.name]: noUselessPathSegments,
    [noWebpackLoaderSyntax.name]: noWebpackLoaderSyntax,
    [order.name]: order,
    [preferDefaultExport.name]: preferDefaultExport,
    [preferNamespaceImport.name]: preferNamespaceImport,
    [unambiguous.name]: unambiguous,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended import rules — catches common import/export mistakes",
      rules: {},
    },
  },
};
