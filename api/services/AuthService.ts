import type { APIRequestContext } from '@playwright/test';

export class AuthService {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseURL: string,
  ) {}

  async getToken() {
    const { BOOKER_USERNAME, BOOKER_PASSWORD } = process.env;
    if (!BOOKER_USERNAME || !BOOKER_PASSWORD) {
      throw new Error(
        'Set BOOKER_USERNAME and BOOKER_PASSWORD to use authenticated booking endpoints.',
      );
    }

    const response = await this.request.post(`${this.baseURL}/auth`, {
      data: { username: BOOKER_USERNAME, password: BOOKER_PASSWORD },
    });
    const status = response.status();
    if (status !== 200) return { status, token: undefined };

    const { token } = (await response.json()) as { token?: string };
    return { status, token };
  }
}
