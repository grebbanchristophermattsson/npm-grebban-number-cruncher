import type { Config } from 'jest';
import { jsWithTsESM } from 'ts-jest/presets';

const packageConfig: Config = {
    cacheDirectory: `${__dirname}/.caches/jest`,
    verbose: false,
    transform: {
        ...jsWithTsESM.transform,
    },
    extensionsToTreatAsEsm: ['.ts', '.tsx'],
    modulePathIgnorePatterns: ['<rootDir>/build/', 'data.ts'],
    collectCoverage: true,
    coverageReporters: ['text-summary'],
    collectCoverageFrom: ['**/src/**/*.{js,jsx,ts,tsx}'],
    logHeapUsage: true,
};

export default packageConfig;
