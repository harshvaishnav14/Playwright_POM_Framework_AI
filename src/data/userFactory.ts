import { randomUUID } from 'node:crypto';

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
  password: string;
}

/** Unique user per call, so parallel tests never collide. */
export function buildUser(overrides: Partial<User> = {}): User {
  const id = randomUUID().slice(0, 8);
  return {
    firstName: 'Test',
    lastName: 'User',
    email: `qa.${id}@example.com`,
    telephone: '9999999999',
    password: `Pw!${id}`,
    ...overrides,
  };
}
