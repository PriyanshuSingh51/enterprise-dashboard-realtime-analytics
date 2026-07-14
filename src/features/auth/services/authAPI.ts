import { apiClient } from '@/services/api/axiosConfig';
import { AuthUser, LoginCredentials } from '../types/auth.types';

interface LoginResponse {
  user: AuthUser;
  token: string;
}

export const AuthAPI = {
  login: (credentials: LoginCredentials) =>
    apiClient.post<LoginResponse>('/auth/login', credentials),
  logout: () => apiClient.post('/auth/logout'),
  me: () => apiClient.get<AuthUser>('/auth/me')
};
