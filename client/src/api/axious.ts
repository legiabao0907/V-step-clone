import axios, { AxiosError, AxiosResponse } from 'axios';
import { IApiError } from '../types/api';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');

      // Phân biệt loại 401 để UI hiển thị thông báo phù hợp
      const responseData = error.response.data as any;
      const message: string = responseData?.message || '';

      if (message.toLowerCase().includes('terminated') || message.toLowerCase().includes('kicked')) {
        // Session bị kick do đăng nhập từ thiết bị khác
        window.dispatchEvent(new CustomEvent('auth:kicked'));
      } else {
        // Session hết hạn, không hợp lệ, hoặc chưa đăng nhập
        window.dispatchEvent(new CustomEvent('auth:logout'));
      }
    }
    if (error.response && error.response.data) {
      return Promise.reject(error.response.data as IApiError);
    }
    return Promise.reject({
      statusCode: 500,
      message: error.message || 'Lỗi kết nối máy chủ',
      success: false,
      errors: [],
    } as unknown as IApiError);
  }
);

export default api;
