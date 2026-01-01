import { apiClient, IncubatorDevice } from './api';
import { API_ENDPOINTS } from '@/constants/api';

export const incubatorService = {
  async getMyDevices(token: string) {
    return apiClient.getWithAuth<IncubatorDevice[]>(
      API_ENDPOINTS.INCUBATOR.MY_DEVICES,
      token
    );
  },
};

