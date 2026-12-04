import { describe, expect, test } from 'bun:test';
import { validateGate } from './index';

describe('ATOM to SAIF test evidence', () => {
  const context = { completed: true, regressions: [], verified: true };

  test('rejects missing test evidence', () => {
    const result = validateGate('atom-to-saif', context);
    expect(result.passed).toBe(false);
    expect(result.failed_checks).toEqual(['tests_pass']);
  });

  for (const tests_passed of [false, null, 1, 'true']) {
    test(`rejects test evidence ${JSON.stringify(tests_passed)}`, () => {
      const result = validateGate('atom-to-saif', { ...context, tests_passed });
      expect(result.passed).toBe(false);
      expect(result.failed_checks).toEqual(['tests_pass']);
    });
  }

  test('accepts an explicit pass when the other checks pass', () => {
    const result = validateGate('atom-to-saif', { ...context, tests_passed: true });
    expect(result.passed).toBe(true);
    expect(result.failed_checks).toEqual([]);
  });
});
