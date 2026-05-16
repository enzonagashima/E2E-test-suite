import type { BookingPayload } from './types.js';

export const bookingFixtures: BookingPayload[] = [
  {
    firstname: 'John',
    lastname: 'Doe',
    totalprice: 111,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-06-10',
      checkout: '2026-06-14',
    },
    additionalneeds: 'Breakfast',
  },
  {
    firstname: 'Maria',
    lastname: 'Silva',
    totalprice: 222,
    depositpaid: false,
    bookingdates: {
      checkin: '2026-07-01',
      checkout: '2026-07-05',
    },
    additionalneeds: 'Airport pickup',
  },
];

export function buildBooking(overrides: Partial<BookingPayload> = {}): BookingPayload {
  const base: BookingPayload = {
    firstname: 'Taylor',
    lastname: 'Jordan',
    totalprice: 321,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-08-01',
      checkout: '2026-08-07',
    },
    additionalneeds: 'Late checkout',
  };

  return {
    ...base,
    ...overrides,
    bookingdates: {
      ...base.bookingdates,
      ...(overrides.bookingdates ?? {}),
    },
  };
}
