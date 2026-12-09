import {
  getUserApi,
  loginUserApi,
  logoutApi,
  registerUserApi,
  updateUserApi,
  type TLoginData,
  type TRegisterData,
} from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { deleteCookie, setCookie } from '@utils/cookie';

import type { TUser } from '@utils-types';

type TUserState = {
  user: TUser | null;
  isAuthChecked: boolean;
  isLoading: boolean;
  error: string | null;
};
const initialState: TUserState = {
  user: null,
  isAuthChecked: false,
  isLoading: false,
  error: null,
};
const rememberSession = (accessToken: string, refreshToken: string): void => {
  setCookie('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
};
const failure = (error: unknown): string =>
  error instanceof Error ? error.message : 'Не удалось выполнить запрос';

export const registerUser = createAsyncThunk<
  TUser,
  TRegisterData,
  { rejectValue: string }
>('user/register', async (data, { rejectWithValue }) => {
  try {
    const result = await registerUserApi(data);
    rememberSession(result.accessToken, result.refreshToken);
    return result.user;
  } catch (e) {
    return rejectWithValue(failure(e));
  }
});
export const loginUser = createAsyncThunk<TUser, TLoginData, { rejectValue: string }>(
  'user/login',
  async (data, { rejectWithValue }) => {
    try {
      const result = await loginUserApi(data);
      rememberSession(result.accessToken, result.refreshToken);
      return result.user;
    } catch (e) {
      return rejectWithValue(failure(e));
    }
  }
);
export const getUser = createAsyncThunk<TUser, void, { rejectValue: string }>(
  'user/get',
  async (_, { rejectWithValue }) => {
    try {
      return (await getUserApi()).user;
    } catch (e) {
      return rejectWithValue(failure(e));
    }
  }
);
export const updateUser = createAsyncThunk<
  TUser,
  Partial<TRegisterData>,
  { rejectValue: string }
>('user/update', async (data, { rejectWithValue }) => {
  try {
    return (await updateUserApi(data)).user;
  } catch (e) {
    return rejectWithValue(failure(e));
  }
});
export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
  'user/logout',
  async (_, { rejectWithValue }) => {
    try {
      await logoutApi();
    } catch (e) {
      return rejectWithValue(failure(e));
    } finally {
      localStorage.removeItem('refreshToken');
      deleteCookie('accessToken');
    }
  }
);

const pending = (state: TUserState): void => {
  state.isLoading = true;
  state.error = null;
};
const rejected = (state: TUserState, error: string | undefined): void => {
  state.isLoading = false;
  state.isAuthChecked = true;
  state.error = error ?? 'Не удалось выполнить запрос';
};
const received = (state: TUserState, user: TUser): void => {
  state.isLoading = false;
  state.isAuthChecked = true;
  state.user = user;
};
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(registerUser.pending, pending)
      .addCase(loginUser.pending, pending)
      .addCase(getUser.pending, pending)
      .addCase(updateUser.pending, pending)
      .addCase(registerUser.fulfilled, (state, action) =>
        received(state, action.payload)
      )
      .addCase(loginUser.fulfilled, (state, action) => received(state, action.payload))
      .addCase(getUser.fulfilled, (state, action) => received(state, action.payload))
      .addCase(updateUser.fulfilled, (state, action) => received(state, action.payload))
      .addCase(registerUser.rejected, (state, action) => rejected(state, action.payload))
      .addCase(loginUser.rejected, (state, action) => rejected(state, action.payload))
      .addCase(getUser.rejected, (state, action) => rejected(state, action.payload))
      .addCase(updateUser.rejected, (state, action) => rejected(state, action.payload))
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.isAuthChecked = true;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.user = null;
        state.isAuthChecked = true;
        state.isLoading = false;
        state.error = action.payload ?? 'Не удалось выйти';
      }),
});
export default userSlice.reducer;
