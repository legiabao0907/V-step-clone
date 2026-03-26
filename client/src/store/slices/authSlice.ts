import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getCurrentUserApi, logoutApi } from '../../api/authService';

// ─── Types ───────────────────────────────────────────────────────────────────
export type ModalType = 'login' | 'register' | null;

interface AuthState {
  isLoggedIn: boolean;
  userInfo: any | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  activeModal: ModalType;
}

// ─── Initial State ────────────────────────────────────────────────────────────
const initialState: AuthState = {
  isLoggedIn: false,
  userInfo: null,
  status: 'idle',
  error: null,
  activeModal: null,
};

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      // Luôn gọi API — server kiểm tra cookie httpOnly
      // Nếu cookie bị xoá/hết hạn, server trả 401 -> rejectWithValue
      const res = await getCurrentUserApi();
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Phiên đăng nhập không hợp lệ');
    }
  }
);

export const logoutUserThunk = createAsyncThunk(
  'auth/logoutUser',
  async (_, { dispatch }) => {
    try {
      await logoutApi();
    } catch (error) {
      console.error("Lỗi khi đăng xuất backend:", error);
    } finally {
      dispatch(authSlice.actions.logout());
    }
  }
);

// ─── Slice ────────────────────────────────────────────────────────────────────
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {

    loginSuccess: (state, action: PayloadAction<{ user: any }>) => {
      state.isLoggedIn = true;
      state.userInfo = action.payload.user;
      state.activeModal = null;
    },

    /**
     * Đăng xuất: xoá token, reset state.
     */
    logout: (state) => {
      state.isLoggedIn = false;
      state.userInfo = null;
    },

    /**
     * Điều khiển modal Login/Register từ bất kỳ component nào.
     */
    setActiveModal: (state, action: PayloadAction<ModalType>) => {
      state.activeModal = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.isLoggedIn = true;
        state.userInfo = action.payload;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.status = 'failed';
        state.isLoggedIn = false;
        state.userInfo = null;
      });
  },
});

export const { loginSuccess, logout, setActiveModal } = authSlice.actions;
export default authSlice.reducer;
