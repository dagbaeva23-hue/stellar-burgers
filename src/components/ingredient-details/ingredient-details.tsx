import { Preloader, IngredientDetailsUI } from '@ui';
import { useParams } from 'react-router-dom';

import { useSelector } from '@services/store';
export const IngredientDetails = (): React.JSX.Element => {
  const { id } = useParams();
  const ingredientData = useSelector((state) =>
    state.ingredients.items.find((item) => item._id === id)
  );
  return ingredientData ? (
    <IngredientDetailsUI ingredientData={ingredientData} />
  ) : (
    <Preloader />
  );
};
