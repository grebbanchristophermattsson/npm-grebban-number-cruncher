import * as TypeDoc from 'typedoc';

/** @type {Partial<import("typedoc").TypeDocOptions>} */
const config = {
    $schema: 'https://typedoc.org/schema.json',
    // name: `${packageName} v${packageVersion}`,
    entryPointStrategy: 'expand',
    skipErrorChecking: true,
    entryPoints: ['src'],
    exclude: ['__tests__'],
    out: './docs',
    json: `./docs/docs.json`,
    readme: 'README.md',
    hideGenerator: true,
    includeVersion: true,
    logLevel: TypeDoc.LogLevel.Warn,
};

// eslint-disable-next-line import/no-default-export -- We need to export as default, that is how the lib uses it.
export default config;
