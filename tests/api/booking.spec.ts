import { expect, test } from '@playwright/test';
import { expectValidBooking } from '../../api/booking-validation';
import type {
  BookingResponse,
  CreateBookingResponse,
} from '../../api/models/booking.types';
import { AuthService } from '../../api/services/AuthService';
import { BookingService } from '../../api/services/BookingService';
import { apiBaseURL } from '../../playwright.config';
import { bookingData } from '../../test-data/api/booking-data';

test('API_01: create, retrieve, and delete a booking', async ({ request }) => {
  const bookingService = new BookingService(request, apiBaseURL);
  const authService = new AuthService(request, apiBaseURL);
  const { status, token } = await authService.getToken();
  expect(status, 'Restful Booker authentication failed').toBe(200);
  if (typeof token !== 'string' || token.length === 0) {
    throw new Error('Restful Booker authentication response did not contain a token.');
  }
  const createResponse = await bookingService.createBooking(bookingData);
  const createdBooking = (await createResponse.json()) as CreateBookingResponse;
  const bookingId = createdBooking.bookingid;
  let bookingDeleted = false;

  try {
    expect(createResponse.status()).toBe(200);
    expect(bookingId).toBeGreaterThan(0);
    expect(createdBooking.booking).toMatchObject(bookingData);
    expect(createdBooking.booking.bookingdates).toEqual(bookingData.bookingdates);

    const getResponse = await bookingService.getBooking(bookingId);
    expect(getResponse.status()).toBe(200);

    const booking = (await getResponse.json()) as BookingResponse;
    expectValidBooking(booking);
    expect(booking).toMatchObject(bookingData);

    const updatedFields = {
      firstname: 'Updated API',
      lastname: 'Updated Automation',
      totalprice: bookingData.totalprice + 25,
    };
    const updatedBooking = { ...bookingData, ...updatedFields };
    const updateResponse = await bookingService.updateBooking(bookingId, updatedBooking, token);
    expect(updateResponse.status()).toBe(200);

    const updateResult = (await updateResponse.json()) as BookingResponse;
    expect(updateResult).toMatchObject(updatedFields);

    const updatedGetResponse = await bookingService.getBooking(bookingId);
    expect(updatedGetResponse.status()).toBe(200);

    const persistedBooking = (await updatedGetResponse.json()) as BookingResponse;
    expectValidBooking(persistedBooking);
    expect(persistedBooking).toMatchObject(updatedFields);

    const deleteResponse = await bookingService.deleteBooking(bookingId, token);
    expect(deleteResponse.status()).toBe(201);
    bookingDeleted = true;

    const deletedBookingResponse = await bookingService.getBooking(bookingId);
    expect(deletedBookingResponse.status()).toBe(404);
  } finally {
    if (
      Number.isInteger(bookingId) &&
      bookingId > 0 &&
      !bookingDeleted
    ) {
      const cleanupResponse = await bookingService.deleteBooking(bookingId, token);
      expect(cleanupResponse.status()).toBe(201);
    }
  }
});

test('API_02: update with an invalid authentication token is forbidden', async ({ request }) => {
  const bookingService = new BookingService(request, apiBaseURL);
  const authService = new AuthService(request, apiBaseURL);
  const { status, token } = await authService.getToken();
  expect(status, 'Restful Booker authentication failed').toBe(200);
  if (typeof token !== 'string' || token.length === 0) {
    throw new Error('Restful Booker authentication response did not contain a token.');
  }

  const createResponse = await bookingService.createBooking(bookingData);
  const createdBooking = (await createResponse.json()) as CreateBookingResponse;

  try {
    expect(createResponse.status()).toBe(200);
    const updateResponse = await bookingService.updateBooking(
      createdBooking.bookingid,
      bookingData,
      'invalid-token',
    );
    expect(updateResponse.status()).toBe(403);
  } finally {
    if (
      Number.isInteger(createdBooking.bookingid) &&
      createdBooking.bookingid > 0
    ) {
      const deleteResponse = await bookingService.deleteBooking(createdBooking.bookingid, token);
      expect(deleteResponse.status()).toBe(201);
    }
  }
});

test('API_03: getting a non-existent booking returns not found', async ({ request }) => {
  const bookingService = new BookingService(request, apiBaseURL);
  const response = await bookingService.getBooking(999999999999);

  expect(response.status()).toBe(404);
});

test('API_04: creating a booking without required fields returns an error', async ({ request }) => {
  const bookingService = new BookingService(request, apiBaseURL);
  const response = await bookingService.createBooking({});
  let bookingId: number | undefined;

  if (response.status() === 200) {
    const createdBooking = (await response.json()) as CreateBookingResponse | null;
    if (!createdBooking || !Number.isInteger(createdBooking.bookingid) || createdBooking.bookingid <= 0) {
      throw new Error('Cannot clean up unexpectedly created booking: invalid booking ID.');
    }
    bookingId = createdBooking.bookingid;
  }

  try {
    expect(response.status()).toBe(500);
    expect(await response.text()).toBe('Internal Server Error');
  } finally {
    if (bookingId !== undefined) {
      const authService = new AuthService(request, apiBaseURL);
      const { status, token } = await authService.getToken();
      expect(status, 'Restful Booker authentication failed').toBe(200);
      if (typeof token !== 'string' || token.length === 0) {
        throw new Error('Restful Booker authentication response did not contain a token.');
      }
      const cleanupResponse = await bookingService.deleteBooking(bookingId, token);
      expect(cleanupResponse.status()).toBe(201);
    }
  }
});
