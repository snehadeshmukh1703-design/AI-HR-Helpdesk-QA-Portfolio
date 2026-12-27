import { test, expect } from '@playwright/test';

const balancePattern = /\b12(?:\.0+)?\s*days?\b/i;

test('Validate correct AI leave balance', () => {
  const response = 'Your QCL balance is 12 days.';
  expect(response).toMatch(balancePattern);
});

test('Reject incorrect AI leave balance', () => {
  const response = 'Your QCL balance is 99 days.';
  expect(response).not.toMatch(balancePattern);
});