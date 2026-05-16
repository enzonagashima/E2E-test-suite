import { expect, request, test } from '@playwright/test';
import { bookingFixtures, buildBooking } from '../../src/api/booking-data.js';
import { expectBookingIdResponse, expectBookingPayload, expectJson } from '../../src/api/assertions.js';
import type { BookingPayload, BookingResponse } from '../../src/api/types.js';

test.describe('Restful Booker bookings', () => {
  test('healthcheck endpoint responds with 201 Created', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const response = await context.get('/ping');
    expect(response.status()).toBe(201);
    expect(await response.text()).toBe('Created');
    await context.dispose();
  });

  test('lists bookings as booking ids', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const response = await context.get('/booking');
    const body = await expectJson<Array<{ bookingid: number }>>(response, 200);

    expect(body.length).toBeGreaterThan(0);
    expectBookingIdResponse(body[0]);
    await context.dispose();
  });

  test('filters bookings by firstname and lastname', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const response = await context.get('/booking', {
      params: { firstname: 'Jim', lastname: 'Brown' },
    });
    const body = await expectJson<Array<{ bookingid: number }>>(response, 200);

    expect(body.length).toBeGreaterThan(0);
    expect(body.every(item => typeof item.bookingid === 'number')).toBeTruthy();
    await context.dispose();
  });

  test('creates a booking', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const payload = buildBooking();
    const response = await context.post('/booking', { data: payload });
    const body = await expectJson<{ bookingid: number; booking: BookingPayload }>(response, 200);

    expectBookingIdResponse(body);
    expectBookingPayload(body.booking);
    expect(body.booking.additionalneeds).toBe(payload.additionalneeds);
    await context.dispose();
  });

  test('retrieves a booking by id', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const response = await context.get('/booking/1');
    const body = await expectJson<BookingResponse>(response, 200);

    expectBookingPayload(body);
    await context.dispose();
  });

  test('rejects a missing booking id with 404', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const response = await context.get('/booking/999999');
    expect(response.status()).toBe(404);
    await context.dispose();
  });

  test('rejects a malformed booking id with 404', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const response = await context.get('/booking/abc');
    expect(response.status()).toBe(404);
    expect(await response.text()).toContain('Not Found');
    await context.dispose();
  });

  test('updates a booking with auth', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const auth = await context.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });
    const { token } = await auth.json();
    const create = await context.post('/booking', { data: buildBooking() });
    const { bookingid } = await create.json();
    const updated = buildBooking({
      firstname: 'Updated',
      lastname: 'Guest',
      totalprice: 999,
    });

    const response = await context.put(`/booking/${bookingid}`, {
      data: updated,
      headers: { Cookie: `token=${token}` },
    });

    const body = await expectJson<BookingPayload>(response, 200);
    expect(body.firstname).toBe('Updated');
    expect(body.lastname).toBe('Guest');
    expect(body.totalprice).toBe(999);
    await context.dispose();
  });

  test('rejects update without auth token', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const create = await context.post('/booking', { data: buildBooking() });
    const { bookingid } = await create.json();

    const response = await context.put(`/booking/${bookingid}`, {
      data: buildBooking({ firstname: 'NoAuth' }),
    });

    expect(response.status()).toBe(403);
    await context.dispose();
  });

  test('patches a booking with auth', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const auth = await context.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });
    const { token } = await auth.json();
    const create = await context.post('/booking', { data: buildBooking() });
    const { bookingid } = await create.json();

    const response = await context.patch(`/booking/${bookingid}`, {
      data: { firstname: 'Patched' },
      headers: { Cookie: `token=${token}` },
    });

    const body = await expectJson<BookingPayload>(response, 200);
    expect(body.firstname).toBe('Patched');
    await context.dispose();
  });

  test('deletes a booking with auth and confirms the booking is gone', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const auth = await context.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });
    const { token } = await auth.json();
    const create = await context.post('/booking', { data: buildBooking() });
    const { bookingid } = await create.json();

    const deleteResponse = await context.delete(`/booking/${bookingid}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(deleteResponse.status()).toBe(201);
    expect(await deleteResponse.text()).toMatch(/created|deleted/i);

    const verify = await context.get(`/booking/${bookingid}`);
    expect(verify.status()).toBe(404);
    await context.dispose();
  });

  test('rejects delete without auth token', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const create = await context.post('/booking', { data: buildBooking() });
    const { bookingid } = await create.json();

    const response = await context.delete(`/booking/${bookingid}`);
    expect(response.status()).toBe(403);
    await context.dispose();
  });

  test('returns 500 for invalid booking payload types', async () => {
    const context = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    const response = await context.post('/booking', {
      data: {
        firstname: 123,
        lastname: true,
        totalprice: 'invalid',
        depositpaid: 'yes',
        bookingdates: { checkin: 1, checkout: 2 },
        additionalneeds: null,
      },
    });

    expect(response.status()).toBe(500);
    expect(await response.text()).toContain('Internal Server Error');
    await context.dispose();
  });
});
