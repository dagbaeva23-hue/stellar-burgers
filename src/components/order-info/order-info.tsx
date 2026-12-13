import { fetchOrderByNumber } from '@slices/orderDetailsSlice';
import { Preloader, OrderInfoUI } from '@ui';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';

import type { TIngredient } from '@utils-types';
export const OrderInfo = (): React.JSX.Element => {
  const { number } = useParams();
  const orderNumber = Number(number);
  const dispatch = useDispatch();
  const ingredients = useSelector((state) => state.ingredients.items);
  const { error, selectedOrder } = useSelector((state) => state.orderDetails);
  const foundOrder = useSelector(
    (state) =>
      [...state.feed.orders, ...state.profileOrders.orders].find(
        (item) => item.number === orderNumber
      ) ?? (selectedOrder?.number === orderNumber ? selectedOrder : null)
  );
  useEffect(() => {
    if (!foundOrder && Number.isFinite(orderNumber))
      void dispatch(fetchOrderByNumber(orderNumber));
  }, [dispatch, foundOrder, orderNumber]);
  const orderInfo = useMemo(() => {
    if (!foundOrder || !ingredients.length) return null;
    const ingredientsInfo = foundOrder.ingredients.reduce<
      Record<string, TIngredient & { count: number }>
    >((acc, id) => {
      const ingredient = ingredients.find((item) => item._id === id);
      if (ingredient)
        acc[id] = acc[id]
          ? { ...acc[id], count: acc[id].count + 1 }
          : { ...ingredient, count: 1 };
      return acc;
    }, {});
    return {
      ...foundOrder,
      ingredientsInfo,
      date: new Date(foundOrder.createdAt),
      total: Object.values(ingredientsInfo).reduce(
        (sum, item) => sum + item.price * item.count,
        0
      ),
    };
  }, [foundOrder, ingredients]);
  if (orderInfo) return <OrderInfoUI orderInfo={orderInfo} />;
  if (error) return <p className="text text_type_main-default">{error}</p>;
  return <Preloader />;
};
