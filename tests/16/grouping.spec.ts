import { test } from '@playwright/test';

//npx playwright test tests/16/grouping.spec.ts --grep group2   

test.describe('group1', () => {
  test('test one', async () => {
    console.log('Running group one -> test one');
  });

  test('test two', async () => {
    console.log('Running group one -> test two');
  });
});

test.describe('group2', () => {
  test('test one', async () => {
    console.log('Running group two -> test one');
  });

  test('test two', async () => {
    console.log('Running group two -> test two');
  });
});