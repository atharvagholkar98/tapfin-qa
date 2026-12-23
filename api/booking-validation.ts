import { expect } from '@playwright/test';
import Ajv from 'ajv';
import type { BookingResponse } from './models/booking.types';
import { bookingResponseSchema } from './schemas/booking.schema';

const validateBookingResponse = new Ajv().compile<BookingResponse>(
  bookingResponseSchema,
);

export function expectValidBooking(booking: BookingResponse): void {
  expect(
    validateBookingResponse(booking),
    JSON.stringify(validateBookingResponse.errors),
  ).toBe(true);
}
