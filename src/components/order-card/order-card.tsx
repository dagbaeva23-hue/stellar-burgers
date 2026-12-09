import { OrderCardUI } from '@ui';
import { memo, useMemo } from 'react';
import { useLocation } from 'react-router-dom';

import { useSelector } from '@services/store';

import type { OrderCardProps } from './type';
import type { TIngredient } from '@utils-types';
const maxIngredients = 6;
export const OrderCard = memo(function OrderCard({
  order,
}: OrderCardProps): React.JSX.Element | null {
  const location = useLocation();
  const ingredients = useSelector((state) => state.ingredients.items);
  const orderInfo = useMemo(() => {
    const ingredientsInfo = order.ingredients
      .map((id) => ingredients.find((item) => item._id === id))
      .filter((item): item is TIngredient => Boolean(item));
    if (!ingredientsInfo.length) return null;
    return {
      ...order,
      ingredientsInfo,
      ingredientsToShow: ingredientsInfo.slice(0, maxIngredients),
      remains: Math.max(ingredientsInfo.length - maxIngredients, 0),
      total: ingredientsInfo.reduce((sum, item) => sum + item.price, 0),
      date: new Date(order.createdAt),
    };
  }, [ingredients, order]);
  return orderInfo ? (
    <OrderCardUI
      orderInfo={orderInfo}
      maxIngredients={maxIngredients}
      locationState={{ background: location }}
    />
  ) : null;
});
