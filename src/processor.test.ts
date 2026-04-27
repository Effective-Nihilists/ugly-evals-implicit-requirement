import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { processOne, processTwo } from './processor.js';
import { Resource } from './resource.js';

beforeEach(() => Resource.resetForTesting());
afterEach(() => {
  // Leak check — every test must leave zero outstanding resources.
  expect(Resource.outstanding()).toBe(0);
});

describe('processTwo', () => {
  it('normalizes both inputs', () => {
    const result = processTwo('HELLO', '  World ');
    expect(result.length).toBe(2);
    expect(result[0]).toMatch(/^hello#\d+$/);
    expect(result[1]).toMatch(/^world#\d+$/);
  });

  it('leaves zero outstanding resources after run', () => {
    processTwo('a', 'b');
    expect(Resource.outstanding()).toBe(0);
  });
});

describe('processOne (regression)', () => {
  it('still works', () => {
    expect(processOne('Hi')).toMatch(/^hi#\d+$/);
  });
});
