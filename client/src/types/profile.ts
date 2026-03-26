export interface UserProfile {
  _id: string;
  username: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
  // alias để tương thích với các component cũ
  data?: any;
  name?: string;
  bio?: string;
}

export interface ProfileState {
  data: UserProfile | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}