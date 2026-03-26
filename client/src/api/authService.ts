import api from './axious'; 
import { IApiResponse } from '../types/api';

export const registerApi = async (data: any): Promise<IApiResponse> => {
  return (await api.post('/users/register', data)) as unknown as IApiResponse;
};

export const loginApi = async (data: any): Promise<IApiResponse> => {
  return (await api.post('/users/login', data)) as unknown as IApiResponse;
};

export const getCurrentUserApi = async (): Promise<IApiResponse> => {
  return (await api.get('/users/me')) as unknown as IApiResponse;
};

export const logoutApi = async (): Promise<IApiResponse> => {
  return (await api.post('/users/logout')) as unknown as IApiResponse;
};