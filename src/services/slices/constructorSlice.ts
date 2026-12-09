import { orderBurgerApi } from '@api';
import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
  TConstructorIngredient,
  TConstructorState,
  TIngredient,
  TOrder,
} from '@utils-types';

type TConstructorStore = TConstructorState & {
  orderRequest: boolean;
  order: TOrder | null;
  error: string | null;
};
const initialState: TConstructorStore = {
  bun: null,
  ingredients: [],
  orderRequest: false,
  order: null,
  error: null,
};
const createItem = (ingredient: TIngredient): TConstructorIngredient => ({
  ...ingredient,
  id: crypto.randomUUID(),
});

export const createOrder = createAsyncThunk<TOrder, string[], { rejectValue: string }>(
  'constructor/createOrder',
  async (ingredients, { rejectWithValue }) => {
    try {
      return (await orderBurgerApi(ingredients)).order;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Не удалось оформить заказ'
      );
    }
  }
);

const constructorSlice = createSlice({
  name: 'constructor',
  initialState,
  reducers: {
    addIngredient: (state, action: PayloadAction<TIngredient>) => {
      if (action.payload.type === 'bun') state.bun = createItem(action.payload);
      else state.ingredients.push(createItem(action.payload));
    },
    removeIngredient: (state, action: PayloadAction<string>) => {
      state.ingredients = state.ingredients.filter((item) => item.id !== action.payload);
    },
    moveIngredient: (state, action: PayloadAction<{ from: number; to: number }>) => {
      const { from, to } = action.payload;
      if (to < 0 || to >= state.ingredients.length) return;
      const [item] = state.ingredients.splice(from, 1);
      if (item) state.ingredients.splice(to, 0, item);
    },
    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
    },
    clearOrder: (state) => {
      state.order = null;
      state.error = null;
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(createOrder.pending, (state) => {
        state.orderRequest = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.orderRequest = false;
        state.order = action.payload;
        state.bun = null;
        state.ingredients = [];
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.orderRequest = false;
        state.error = action.payload ?? 'Не удалось оформить заказ';
      }),
});
export const {
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor,
  clearOrder,
} = constructorSlice.actions;
export default constructorSlice.reducer;
