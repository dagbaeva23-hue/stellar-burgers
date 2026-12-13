import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { TConnectionStatus, TOrdersData } from '@utils-types';

type TProfileOrdersStore = TOrdersData & {
  connectionStatus: TConnectionStatus;
  error: string | null;
};
const initialState: TProfileOrdersStore = {
  orders: [],
  total: 0,
  totalToday: 0,
  connectionStatus: 'offline',
  error: null,
};
const profileOrdersSlice = createSlice({
  name: 'profileOrders',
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
  },
});
export const profileOrdersActions = profileOrdersSlice.actions;
export default profileOrdersSlice.reducer;
