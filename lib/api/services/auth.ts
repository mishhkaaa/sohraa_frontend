import { post } from '../client';
import { LoginRequest, LoginResponse } from '../types';

export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return post<LoginResponse>('/auth/login', credentials);
  },

  async logout(): Promise<void> {
    return post<void>('/auth/logout');
  },

  async refreshToken(): Promise<LoginResponse> {
    return post<LoginResponse>('/auth/refresh-token');
  },

  async getCurrentUser() {
    return post('/auth/me');
  },
};
