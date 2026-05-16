export type BookingDates = {
  checkin: string;
  checkout: string;
};

export type BookingPayload = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds: string;
};

export type BookingResponse = BookingPayload & {
  bookingid?: number;
};

export type AuthTokenResponse = {
  token: string;
};

export type BookingIdResponse = {
  bookingid: number;
};
