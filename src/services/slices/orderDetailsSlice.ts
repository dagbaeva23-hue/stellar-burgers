import { getOrderByNumberApi } from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { TOrder } from '@utils-types';
type TState = { selectedOrder: TOrder | null; isLoading: boolean; error: string | null };
const initialState: TState = { selectedOrder: null, isLoading: false, error: null };
export const fetchOrderByNumber = createAsyncThunk<
  TOrder,
  number,
  { rejectValue: string }
>('orderDetails/fetch', async (number, { rejectWithValue }) => {
  try {
    const order = (await getOrderByNumberApi(number)).orders[0];
    if (!order) throw new Error('Заказ не найден');
    return order;
  } catch (e) {
    return rejectWithValue(
      e instanceof Error ? e.message : 'Не удалось загрузить заказ'
    );
  }
});
const orderDetailsSlice = createSlice({
  name: 'orderDetails',
  initialState,
  reducers: {
    clearOrderDetails: (state) => {
      state.selectedOrder = null;
      state.error = null;
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(fetchOrderByNumber.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOrderByNumber.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedOrder = action.payload;
      })
      .addCase(fetchOrderByNumber.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Не удалось загрузить заказ';
      }),
});
export const { clearOrderDetails } = orderDetailsSlice.actions;
export default orderDetailsSlice.reducer;
