import { moveIngredient, removeIngredient } from '@slices/constructorSlice';
import { BurgerConstructorElementUI } from '@ui';
import { memo } from 'react';

import { useDispatch } from '@services/store';

import type { BurgerConstructorElementProps } from './type';
export const BurgerConstructorElement = memo(function BurgerConstructorElement({
  ingredient,
  index,
  totalItems,
}: BurgerConstructorElementProps): React.JSX.Element {
  const dispatch = useDispatch();
  return (
    <BurgerConstructorElementUI
      ingredient={ingredient}
      index={index}
      totalItems={totalItems}
      handleMoveUp={() => dispatch(moveIngredient({ from: index, to: index - 1 }))}
      handleMoveDown={() => dispatch(moveIngredient({ from: index, to: index + 1 }))}
      handleClose={() => dispatch(removeIngredient(ingredient.id))}
    />
  );
});
