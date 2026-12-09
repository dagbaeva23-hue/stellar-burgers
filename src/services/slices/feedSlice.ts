import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { TConnectionStatus, TOrder, TOrdersData } from '@utils-types';

type TFeedStore = TOrdersData & {
  isLoading: boolean;
  connectionStatus: TConnectionStatus;
  error: string | null;
};
const initialState: TFeedStore = {
  orders: [],
  total: 0,
  totalToday: 0,
  isLoading: false,
  connectionStatus: 'offline',
  error: null,
};
const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    connecting: (state) => {
      state.connectionStatus = 'connecting';
      state.error = null;
    },
    received: (state, action: PayloadAction<TOrdersData>) => {
      Object.assign(state, action.payload, { connectionStatus: 'online', error: null });
    },
    failed: (state, action: PayloadAction<string>) => {
      state.connectionStatus = 'error';
      state.error = action.payload;
    },
    closed: (state) => {
      state.connectionStatus = 'offline';
    },
    setOrders: (state, action: PayloadAction<TOrder[]>) => {
      state.orders = action.payload;
    },
  },
});
export const feedActions = feedSlice.actions;
export default feedSlice.reducer;
