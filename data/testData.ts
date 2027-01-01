export interface UserCredentials {
  username: string;
  password: string;
}

export interface ApiUserPayload {
  name: string;
  job: string;
}

export const TestData = {
  credentials: {
    standardUser: {
      username: process.env.APP_USERNAME || 'tomsmith',
      password: process.env.APP_PASSWORD || 'SuperSecretPassword!',
    } satisfies UserCredentials,
  },
  api: {
    baseUrl: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
    newUser: {
      name: 'Senior QA Architect',
      job: 'Staff SDET',
    } satisfies ApiUserPayload,
  },
  messages: {
    loginSuccess: 'You logged into a secure area!',
    logoutSuccess: 'You logged out of the secure area!',
  },
} as const;

