import * as TypeDoc from 'typedoc';

/** @type {Partial<import("typedoc").TypeDocOptions>} */
const config = {
    $schema: 'https://typedoc.org/schema.json',
    hideGenerator: true,
    includeVersion: true,
    logLevel: TypeDoc.LogLevel.Error,
    skipErrorChecking: true,
    entryPoints: [`./docs/*.json`],
    entryPointStrategy: TypeDoc.EntryPointStrategy.Merge,
    plugin: ['typedoc-plugin-markdown', 'typedoc-github-wiki-theme', 'typedoc-plugin-merge-modules'],
    mergeModulesRenameDefaults: true,
    mergeModulesMergeMode: 'module',
    out: './wiki',
};

// eslint-disable-next-line import/no-default-export -- We need to export as default, that is how the lib uses it.
export default config;
