import { Platform } from 'react-native';

const getApiBaseUrl = () => {
  if (typeof __DEV__ !== 'undefined' && __DEV__) {
    if (Platform.OS === 'android') {
      return 'http://10.0.2.2:5269';
    }
    return 'http://localhost:5269';
  }
  return 'https://your-production-url.com';
};

export const API_BASE_URL = getApiBaseUrl();

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/api/Auth/register',
    LOGIN: '/api/Auth/login',
  },
  INCUBATOR: {
    MY_DEVICES: '/api/Incubator/my-devices',
  },
  USER_INCUBATOR: {
    MY_INCUBATORS: '/api/UserIncubator/my-incubators',
  },
};

