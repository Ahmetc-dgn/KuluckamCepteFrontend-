import { apiClient, UserIncubator } from './api';
import { API_ENDPOINTS } from '@/constants/api';

export const userIncubatorService = {
  async getMyIncubators(token: string) {
    return apiClient.getWithAuth<UserIncubator[]>(
      API_ENDPOINTS.USER_INCUBATOR.MY_INCUBATORS,
      token
    );
  },
};

