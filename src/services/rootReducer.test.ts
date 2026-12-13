import { rootReducer } from './rootReducer';

describe('rootReducer', () => {
  it('creates initial state for every connected slice', () => {
    const state = rootReducer(undefined, { type: '@@INIT' });

    expect(state).toEqual({
      ingredients: { items: [], isLoading: false, error: null },
      burgerConstructor: {
        bun: null,
        ingredients: [],
        orderRequest: false,
        order: null,
        error: null,
      },
      user: { user: null, isAuthChecked: false, isLoading: false, error: null },
      feed: {
        orders: [],
        total: 0,
        totalToday: 0,
        isLoading: false,
        error: null,
        connectionStatus: 'offline',
      },
      profileOrders: {
        orders: [],
        total: 0,
        totalToday: 0,
        connectionStatus: 'offline',
        error: null,
      },
      orderDetails: { selectedOrder: null, isLoading: false, error: null },
    });
  });
});
