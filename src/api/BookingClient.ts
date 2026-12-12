import { expect, type APIRequestContext, type APIResponse } from '@playwright/test';
import { env } from '../config/env';
import type { Booking } from './schemas';

/** API equivalent of a page object: tests never build URLs or headers themselves. */
export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}

  async createToken(): Promise<string> {
    const res = await this.request.post('/auth', {
      data: { username: env.apiUsername, password: env.apiPassword },
    });
    expect(res.status()).toBe(200);
    const { token } = await res.json();
    expect(token, 'auth token').toBeTruthy();
    return token;
  }

  create(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  update(id: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { data: booking, headers: this.auth(token) });
  }

  patch(id: number, changes: Partial<Booking>, token?: string): Promise<APIResponse> {
    return this.request.patch(`/booking/${id}`, {
      data: changes,
      headers: token ? this.auth(token) : {},
    });
  }

  delete(id: number, token: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, { headers: this.auth(token) });
  }

  private auth(token: string): Record<string, string> {
    return { Cookie: `token=${token}` };
  }
}
