import { test, expect, request } from '@playwright/test';
import { expectJson, expectTokenResponse } from '../../src/api/assertions.js';

test.describe('Restful Booker auth', () => {
  test('creates a token with valid credentials', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const response = await context.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });

    const body = await expectJson<{ token: string }>(response, 200);
    expectTokenResponse(body);
    await context.dispose();
  });

  test('rejects invalid credentials', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const response = await context.post('/auth', {
      data: { username: 'admin', password: 'wrong-password' },
    });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ reason: 'Bad credentials' });
    await context.dispose();
  });
});
