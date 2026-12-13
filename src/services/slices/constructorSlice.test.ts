import reducer, {
  addIngredient,
  clearConstructor,
  moveIngredient,
  removeIngredient,
} from './constructorSlice';

import type { TIngredient } from '@utils-types';

const bun: TIngredient = {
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

const filling: TIngredient = {
  ...bun,
  _id: 'main-1',
  name: 'Тестовая котлета',
  type: 'main',
};

describe('constructorSlice', () => {
  it('adds a bun and gives each repeated filling a unique identifier', () => {
    let state = reducer(undefined, addIngredient(bun));
    state = reducer(state, addIngredient(filling));
    state = reducer(state, addIngredient(filling));

    expect(state.bun).toMatchObject(bun);
    expect(state.ingredients).toHaveLength(2);
    expect(state.ingredients[0]).toMatchObject(filling);
    expect(state.ingredients[0].id).not.toBe(state.ingredients[1].id);
  });

  it('removes and reorders fillings by their constructor identifiers', () => {
    let state = reducer(undefined, addIngredient(filling));
    state = reducer(state, addIngredient({ ...filling, _id: 'sauce-1', name: 'Соус' }));
    state = reducer(
      state,
      addIngredient({ ...filling, _id: 'main-2', name: 'Вторая котлета' })
    );

    const removedId = state.ingredients[1].id;
    state = reducer(state, removeIngredient(removedId));
    state = reducer(state, moveIngredient({ from: 1, to: 0 }));

    expect(state.ingredients.map((item) => item._id)).toEqual(['main-2', 'main-1']);
  });

  it('clears both the bun and fillings', () => {
    let state = reducer(undefined, addIngredient(bun));
    state = reducer(state, addIngredient(filling));
    state = reducer(state, clearConstructor());

    expect(state).toMatchObject({ bun: null, ingredients: [] });
  });
});
