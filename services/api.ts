import { API_BASE_URL } from '@/constants/api';

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  isSuccess?: boolean;
}

export interface AccessToken {
  token: string;
  expiration: string;
}

export interface UserForRegister {
  email: string;
  password: string;
}

export interface UserForLogin {
  email: string;
  password: string;
}

export interface UserIncubator {
  id: string;
  userId: string;
  deviceId: number;
  eggId: number;
  eggName: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  remainingDays: number;
  isActive: boolean;
  normalTemperature: number;
  emergenceTemperature: number;
  normalHumidity: number;
  emergenceHumidity: number;
  instantaneous_temperature: number;
  instantaneous_humidity: number;
}

export interface IncubatorDevice {
  id: string;
  user_id: string;
  deviceId: number;
  timestamp: string;
  incubatorStatus: boolean;
}

class ApiClient {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      console.log('API Request:', url);
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });
      
      clearTimeout(timeoutId);

      let data;
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        data = text ? { message: text } : { message: 'Bir hata oluştu' };
      }

      if (!response.ok) {
        return {
          isSuccess: false,
          message: data.message || data || `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      return {
        isSuccess: true,
        data: data as T,
      };
    } catch (error) {
      console.error('API Error:', error);
      
      let errorMessage = 'Network error - Backend\'e bağlanılamadı';
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          errorMessage = 'İstek zaman aşımına uğradı. Backend çalışıyor mu kontrol edin.';
        } else {
          errorMessage = error.message || errorMessage;
        }
      }
      
      return {
        isSuccess: false,
        message: errorMessage,
      };
    }
  }

  async post<T>(endpoint: string, body: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  async get<T>(endpoint: string, headers?: HeadersInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'GET',
      headers,
    });
  }

  async getWithAuth<T>(endpoint: string, token: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }
}

export const apiClient = new ApiClient();

