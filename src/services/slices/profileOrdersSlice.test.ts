import reducer, { profileOrdersActions } from './profileOrdersSlice';

import type { TOrder } from '@utils-types';

const order: TOrder = {
  _id: 'order-1',
  status: 'done',
  name: 'Тестовый бургер',
  createdAt: '2026-01-01T12:00:00.000Z',
  updatedAt: '2026-01-01T12:00:00.000Z',
  number: 1001,
  ingredients: ['bun-1'],
};

describe('profileOrdersSlice', () => {
  it('updates connection state and feed data', () => {
    let state = reducer(undefined, profileOrdersActions.connecting());
    expect(state.connectionStatus).toBe('connecting');
    expect(state.error).toBeNull();

    state = reducer(
      state,
      profileOrdersActions.received({ orders: [order], total: 1, totalToday: 1 })
    );
    expect(state).toMatchObject({
      connectionStatus: 'online',
      orders: [order],
      total: 1,
      totalToday: 1,
      error: null,
    });

    state = reducer(state, profileOrdersActions.failed('Нет соединения'));
    expect(state).toMatchObject({ connectionStatus: 'error', error: 'Нет соединения' });

    state = reducer(state, profileOrdersActions.closed());
    expect(state.connectionStatus).toBe('offline');
  });
});
