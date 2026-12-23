import type { APIRequestContext } from '@playwright/test';
import type { BookingResponse } from '../models/booking.types';

export class BookingService {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseURL: string,
  ) {}

  createBooking(booking: Partial<BookingResponse>) {
    return this.request.post(`${this.baseURL}/booking`, {
      data: booking,
    });
  }

  getBooking(bookingId: number) {
    return this.request.get(`${this.baseURL}/booking/${bookingId}`);
  }

  updateBooking(bookingId: number, booking: BookingResponse, token: string) {
    return this.request.put(`${this.baseURL}/booking/${bookingId}`, {
      data: booking,
      headers: { Cookie: `token=${token}` },
    });
  }

  deleteBooking(bookingId: number, token: string) {
    return this.request.delete(`${this.baseURL}/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
  }
}
