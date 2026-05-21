import { ApiUser, AuthResponse, RegisterResponse, User } from ".";
import { api } from "../services/api";

const DEFAULT_AVATAR =
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop';

function mapApiUserToUser(apiUser: ApiUser): User {
  const email = apiUser.email ?? '';
  return {
    id: apiUser.id,
    displayName: apiUser.name,
    username: email.split('@')[0] || String(apiUser.id),
    email: apiUser.email,
    avatar: DEFAULT_AVATAR,
  };
}

export const authAPI = {

  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const data = await api.post<AuthResponse & { user: ApiUser | User }>('/login', {
        email,
        password,
        name: 'Yourtube Extension'
      });

      const user = 'name' in data.user
        ? mapApiUserToUser(data.user as ApiUser)
        : (data.user as User);

      const auth: AuthResponse = { user, token: data.token };

      api.saveAuth(auth.user, auth.token);

      return auth;

    } catch {
      throw new Error('Login failed. Please check your credentials.');
    }
  },

  async register(
    cellphone: string,
    email: string,
    password: string
  ): Promise<AuthResponse> {

    try {
      const data = await api.post<RegisterResponse>('/register', {
        cellphone,
        email,
        password,
        password_confirmation: password,
        name: 'Yourtube'
      });

      try {
        return await this.login(email, password);
      } catch {
        throw new Error(
          data.message || 'Registration succeeded. Please sign in.'
        );
      }

    } catch (err) {
      if (err instanceof Error) throw err;
      throw new Error('Registration failed. Please try again.');
    }
  },

  async getUser(): Promise<User> {
    return api.get<User>('/user');
  },

  async logout(): Promise<void> {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      api.logout();
    }
  }

};
