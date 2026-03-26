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
      window.dispatchEvent(new CustomEvent('auth:logout'));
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
