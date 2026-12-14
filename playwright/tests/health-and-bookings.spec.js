const { test, expect } = require('@playwright/test');

test.describe('Restful-Booker GET Endpoints', () => {

  test('GET /ping - Health check returns 201 Created', async ({ request }) => {
    const response = await request.get('/ping');

    expect(response.status()).toBe(201);
    const bodyText = await response.text();
    expect(bodyText).toBe('Created');
  });

  test('GET /booking - Fetch all booking IDs returns non-empty array', async ({ request }) => {
    const response = await request.get('/booking');

    expect(response.status()).toBe(200);
    const bookings = await response.json();

    expect(Array.isArray(bookings)).toBeTruthy();
    expect(bookings.length).toBeGreaterThan(0);
    expect(bookings[0]).toHaveProperty('bookingid');
    expect(typeof bookings[0].bookingid).toBe('number');
  });

  test('GET /booking - Filter by non-existent query params returns empty array', async ({ request }) => {
    const response = await request.get('/booking', {
      params: {
        firstname: 'NonExistentName999',
        lastname: 'GhostUser999',
      },
    });

    expect(response.status()).toBe(200);
    const bookings = await response.json();
    expect(bookings).toEqual([]);
  });

});