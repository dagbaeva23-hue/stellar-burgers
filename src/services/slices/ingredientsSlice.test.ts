import reducer, { fetchIngredients } from './ingredientsSlice';

import type { TIngredient } from '@utils-types';

const ingredient: TIngredient = {
  _id: 'bun-1',
  name: 'Тестовая булка',
  type: 'bun',
  proteins: 10,
  fat: 8,
  carbohydrates: 20,
  calories: 180,
  price: 125,
  image: 'bun.png',
  image_large: 'bun-large.png',
  image_mobile: 'bun-mobile.png',
};

describe('ingredientsSlice', () => {
  it('tracks the pending, fulfilled and rejected ingredient requests', () => {
    let state = reducer(undefined, fetchIngredients.pending('request-1'));
    expect(state).toMatchObject({ items: [], isLoading: true, error: null });

    state = reducer(state, fetchIngredients.fulfilled([ingredient], 'request-1'));
    expect(state).toMatchObject({ items: [ingredient], isLoading: false, error: null });

    state = reducer(
      state,
      fetchIngredients.rejected(
        new Error('network error'),
        'request-2',
        undefined,
        'network error'
      )
    );
    expect(state).toMatchObject({
      items: [ingredient],
      isLoading: false,
      error: 'network error',
    });
  });
});
