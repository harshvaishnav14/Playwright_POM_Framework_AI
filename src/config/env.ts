import 'dotenv/config';

/** Single place for environment settings. Defaults point at public demo systems. */
export const env = {
  uiBaseUrl: process.env.UI_BASE_URL ?? 'https://tutorialsninja.com/demo/',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com',
  apiUsername: process.env.API_USERNAME ?? 'admin',
  apiPassword: process.env.API_PASSWORD ?? 'password123',
};
