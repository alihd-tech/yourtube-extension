import type { User } from '../types';

const API_BASE_URL = 'https://api.fundapump.ir/api';

const TOKEN_KEY = 'yourtube_token';
const USER_KEY = 'yourtube_user';

class APIClient {
  private getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private setAuth(user: User, token: string) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  private clearAuth() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {

    const token = this.getToken();

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      credentials: 'include',
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });

    if (response.status === 401) {
      this.clearAuth();
      window.location.reload();
      throw new Error('Unauthorized');
    }

    let data = null;

    try {
      data = await response.json();
    } catch {
      throw new Error('Invalid server response');
    }

    if (!response.ok) {
      throw new Error(data?.message || 'Request failed');
    }

    return data as T;
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, body?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  saveAuth(user: User, token: string) {
    this.setAuth(user, token);
  }

  logout() {
    this.clearAuth();
  }
}

export const api = new APIClient();
