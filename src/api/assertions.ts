import { expect } from '@playwright/test';
import type { APIResponse } from '@playwright/test';
import type { AuthTokenResponse, BookingIdResponse, BookingPayload, BookingResponse } from './types.js';

export async function expectJson<T>(response: APIResponse, status: number): Promise<T> {
  expect(response.status(), `Unexpected status for ${response.url()}`).toBe(status);
  return (await response.json()) as T;
}

export function expectBookingPayload(payload: BookingPayload | BookingResponse) {
  expect(payload.firstname).toBeTruthy();
  expect(payload.lastname).toBeTruthy();
  expect(typeof payload.totalprice).toBe('number');
  expect(typeof payload.depositpaid).toBe('boolean');
  expect(payload.bookingdates.checkin).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(payload.bookingdates.checkout).toMatch(/^\d{4}-\d{2}-\d{2}$/);
}

export function expectBookingIdResponse(body: BookingIdResponse) {
  expect(body.bookingid).toEqual(expect.any(Number));
}

export function expectTokenResponse(body: AuthTokenResponse) {
  expect(body.token).toMatch(/^[a-f0-9]+$/i);
}
