import { APIRequestContext, expect, test } from '@playwright/test';
import { ApiUserPayload, TestData } from '../../data/testData';

export interface CreatedUserResponse extends ApiUserPayload {
  id: number;
}

export class UserApiService {
  private readonly baseUrl = TestData.api.baseUrl;

  constructor(private readonly request: APIRequestContext) {}

  async createUser(payload: ApiUserPayload): Promise<CreatedUserResponse> {
    return await test.step(`API: POST /users (${payload.name})`, async () => {
      const response = await this.request.post(`${this.baseUrl}/users`, {
        data: payload,
        headers: { 'Content-Type': 'application/json' },
      });

      expect(response.status()).toBe(201);
      const body = (await response.json()) as CreatedUserResponse;
      expect(body.id).toBeDefined();
      return body;
    });
  }

  async getUserById(userId: number): Promise<Record<string, unknown>> {
    return await test.step(`API: GET /users/${userId}`, async () => {
      const response = await this.request.get(`${this.baseUrl}/users/${userId}`);
      expect(response.ok()).toBeTruthy();
      return await response.json();
    });
  }

  async deleteUser(userId: number): Promise<void> {
    await test.step(`API: DELETE /users/${userId}`, async () => {
      const response = await this.request.delete(`${this.baseUrl}/users/${userId}`);
      expect(response.status()).toBe(200);
    });
  }
}