import { OrderStatusUI } from '@ui';

import type { OrderStatusProps } from './type';
const STATUS_TEXT: Record<string, string> = {
  pending: 'Готовится',
  done: 'Выполнен',
  created: 'Создан',
  cancel: 'Отменён',
};
const STATUS_COLOR: Record<string, string> = {
  pending: '#E52B1A',
  done: '#00CCCC',
  created: '#F2F2F3',
  cancel: '#F2F2F3',
};
export const OrderStatus = ({ status }: OrderStatusProps): React.JSX.Element => (
  <OrderStatusUI
    textStyle={STATUS_COLOR[status] ?? '#F2F2F3'}
    text={STATUS_TEXT[status] ?? 'В обработке'}
  />
);
