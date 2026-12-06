import { test } from '@playwright/test';

test.beforeAll(async () => {
  console.log('[BEFORE ALL] Runs once before all tests in this file');
});

test.afterAll(async () => {
  console.log('[AFTER ALL] Runs once after all tests in this file');
});

test.beforeEach(async ({}, testInfo) => {
  console.log(`[BEFORE EACH] Starting: ${testInfo.title}`);
});

test.afterEach(async ({}, testInfo) => {
  console.log(`[AFTER EACH] Finished: ${testInfo.title} — status: ${testInfo.status}`);
});

test('check battery level log', async () => {
  const battery = Math.floor(Math.random() * 100) + 1;
  console.log(`Battery at ${battery}%`);
});

test('pick random color swatch', async () => {
  const colors = ['red', 'teal', 'amber', 'indigo'];
  const picked = colors[Math.floor(Math.random() * colors.length)];
  console.log(`Selected color: ${picked}`);
});

test('simulate dice roll', async () => {
  const roll = Math.floor(Math.random() * 6) + 1;
  console.log(`Rolled a ${roll}`);
});

test('generate random session code', async () => {
  const code = Math.random().toString(36).substring(2, 8).toUpperCase();
  console.log(`Session code: ${code}`);
});