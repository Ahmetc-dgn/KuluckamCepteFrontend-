import { apiClient, AccessToken, UserForRegister, UserForLogin } from './api';
import { API_ENDPOINTS } from '@/constants/api';

export const authService = {
  async register(userData: UserForRegister) {
    return apiClient.post<AccessToken>(API_ENDPOINTS.AUTH.REGISTER, userData);
  },

  async login(userData: UserForLogin) {
    return apiClient.post<AccessToken>(API_ENDPOINTS.AUTH.LOGIN, userData);
  },
};

