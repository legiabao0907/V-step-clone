import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ProfileState, UserProfile } from '../../types/profile';
import { fetchProfileApi, updateProfileApi } from '../../api/profileApi';

const initialState: ProfileState = {
  data: null,
  status: 'idle',
  error: null,
};

export const fetchProfile = createAsyncThunk(
  'profile/fetchProfile',
  async () => {
    const response = await fetchProfileApi();
    return response;
  }
);

export const updateProfile = createAsyncThunk(
  'profile/updateProfile',
  async (data: Partial<UserProfile>, { rejectWithValue }) => {
    try {
      const response = await updateProfileApi(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Cập nhật thất bại');
    }
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    updateProfileLocal: (state, action: PayloadAction<Partial<UserProfile>>) => {
      if (state.data) {
        state.data = { ...state.data, ...action.payload };
      }
    },
    resetProfileStatus: (state) => {
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProfile.fulfilled, (state, action: PayloadAction<UserProfile>) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch profile';
      })
      .addCase(updateProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateProfile.fulfilled, (state, action: PayloadAction<UserProfile>) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string || 'Cập nhật thất bại';
      });
  },
});

export const { updateProfileLocal, resetProfileStatus } = profileSlice.actions;
export default profileSlice.reducer;