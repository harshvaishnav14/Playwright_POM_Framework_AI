import { bookingSchema, createdBookingSchema } from '../../src/api/schemas';
import { buildBooking } from '../../src/data/bookingFactory';
import { expect, test } from '../../src/fixtures/test';

test('service is healthy @smoke', async ({ request }) => {
  const res = await request.get('/ping');
  expect(res.status()).toBe(201); // this API answers 201 on ping
});

test('booking lifecycle: create, read, update, patch, delete @smoke', async ({ bookingClient }) => {
  const booking = buildBooking();
  let id = 0;

  await test.step('create', async () => {
    const res = await bookingClient.create(booking);
    expect(res.status()).toBe(200);
    const body = createdBookingSchema.parse(await res.json());
    expect(body.booking).toEqual(booking);
    id = body.bookingid;
  });

  await test.step('read', async () => {
    const res = await bookingClient.get(id);
    expect(res.status()).toBe(200);
    expect(bookingSchema.parse(await res.json())).toEqual(booking);
  });

  const token = await bookingClient.createToken();

  await test.step('update', async () => {
    const res = await bookingClient.update(id, { ...booking, totalprice: 200 }, token);
    expect(res.status()).toBe(200);
    expect(bookingSchema.parse(await res.json())).toEqual({ ...booking, totalprice: 200 });
  });

  await test.step('patch', async () => {
    const res = await bookingClient.patch(id, { firstname: 'Updated' }, token);
    expect(res.status()).toBe(200);
    expect(bookingSchema.parse(await res.json())).toEqual({
      ...booking,
      firstname: 'Updated',
      totalprice: 200,
    });
  });

  await test.step('delete', async () => {
    expect((await bookingClient.delete(id, token)).status()).toBe(201);
    expect((await bookingClient.get(id)).status()).toBe(404);
  });
});

test('update without a token is forbidden', async ({ bookingClient }) => {
  const booking = buildBooking();
  const createRes = await bookingClient.create(booking);
  expect(createRes.status()).toBe(200);
  const created = createdBookingSchema.parse(await createRes.json());
  const res = await bookingClient.patch(created.bookingid, { firstname: 'Hacker' });
  expect(res.status()).toBe(403);

  const after = await bookingClient.get(created.bookingid);
  expect(await after.json()).toEqual(booking);
});

test('wrong credentials return no token', async ({ request }) => {
  const res = await request.post('/auth', { data: { username: 'admin', password: 'nope' } });
  expect(res.status()).toBe(200); // quirk: this API returns 200, not 401
  expect(await res.json()).toEqual({ reason: 'Bad credentials' });
});

test('unknown booking returns 404', async ({ bookingClient }) => {
  expect((await bookingClient.get(999_999_999)).status()).toBe(404);
});
