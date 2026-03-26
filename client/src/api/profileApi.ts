import api from './axious';
import { UserProfile } from '../types/profile';

export const fetchProfileApi = async (): Promise<UserProfile> => {
  const response = await api.get(`/users/me`);
  return (response as any).data as UserProfile;
};

export const updateProfileApi = async (data: Partial<UserProfile>): Promise<UserProfile> => {
  const response = await api.patch('/users/update-profile', data);
  return (response as any).data as UserProfile;
};