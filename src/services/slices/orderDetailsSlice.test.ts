import reducer, { clearOrderDetails, fetchOrderByNumber } from './orderDetailsSlice';

import type { TOrder } from '@utils-types';

const order: TOrder = {
  _id: 'order-1002',
  status: 'done',
  name: 'Тестовый бургер',
  createdAt: '2026-01-01T12:00:00.000Z',
  updatedAt: '2026-01-01T12:00:00.000Z',
  number: 1002,
  ingredients: ['bun-1'],
};

describe('orderDetailsSlice', () => {
  it('tracks loading, data, errors, and reset', () => {
    let state = reducer(undefined, fetchOrderByNumber.pending('request-1', 1002));
    expect(state).toMatchObject({ isLoading: true, error: null, selectedOrder: null });

    state = reducer(state, fetchOrderByNumber.fulfilled(order, 'request-1', 1002));
    expect(state).toMatchObject({ isLoading: false, error: null, selectedOrder: order });

    state = reducer(
      state,
      fetchOrderByNumber.rejected(
        new Error('Не удалось загрузить заказ'),
        'request-2',
        1003
      )
    );
    expect(state).toMatchObject({
      isLoading: false,
      error: 'Не удалось загрузить заказ',
      selectedOrder: order,
    });

    state = reducer(state, clearOrderDetails());
    expect(state).toMatchObject({ selectedOrder: null, error: null });
  });
});
