import { describe, expect, test } from '@jest/globals';
import { helloWorld } from '../src/helloWorld';
import { otherFunction } from '../src/otherFunction';

describe('helloWorld', () => {
    test('Test if true is true', () => {
        expect(helloWorld()).toBe(true);
    });
});

describe('otherFunction', () => {
    test('Test if false is false', () => {
        expect(otherFunction()).toBe(false);
    });
});